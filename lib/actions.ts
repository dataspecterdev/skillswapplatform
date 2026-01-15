"use server"

import { createUser, signIn, signOut, getCurrentUser } from "./auth"
import { sql } from "./db"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

// Validation helpers
function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function validatePassword(password: string): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  if (password.length < 8) errors.push("Password must be at least 8 characters")
  if (!/[A-Z]/.test(password)) errors.push("Password must contain an uppercase letter")
  if (!/[a-z]/.test(password)) errors.push("Password must contain a lowercase letter")
  if (!/[0-9]/.test(password)) errors.push("Password must contain a number")
  return { valid: errors.length === 0, errors }
}

export async function registerAction(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string
  const confirmPassword = formData.get("confirmPassword") as string
  const displayName = formData.get("displayName") as string

  // Server-side validation
  if (!email || !password || !displayName) {
    return { error: "All fields are required" }
  }

  if (!validateEmail(email)) {
    return { error: "Please enter a valid email address" }
  }

  const passwordValidation = validatePassword(password)
  if (!passwordValidation.valid) {
    return { error: passwordValidation.errors[0] }
  }

  if (password !== confirmPassword) {
    return { error: "Passwords do not match" }
  }

  if (displayName.length < 2 || displayName.length > 50) {
    return { error: "Display name must be between 2 and 50 characters" }
  }

  const result = await createUser(email, password, displayName)

  if (result.error) {
    return { error: result.error }
  }

  redirect("/dashboard")
}

export async function loginAction(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  if (!email || !password) {
    return { error: "Email and password are required" }
  }

  if (!validateEmail(email)) {
    return { error: "Please enter a valid email address" }
  }

  const result = await signIn(email, password)

  if (result.error) {
    return { error: result.error }
  }

  redirect("/dashboard")
}

export async function logoutAction() {
  await signOut()
  redirect("/")
}

export async function addToCart(formData: FormData) {
  const user = await getCurrentUser()
  if (!user) {
    return { error: "Please sign in to add items to cart" }
  }

  const skillName = formData.get("skillName") as string
  const skillCategory = formData.get("skillCategory") as string
  const providerName = formData.get("providerName") as string
  const durationMinutes = Number.parseInt(formData.get("durationMinutes") as string) || 60
  const notes = formData.get("notes") as string

  await sql`
    INSERT INTO cart_items (user_id, skill_name, skill_category, provider_name, duration_minutes, notes)
    VALUES (${user.id}, ${skillName}, ${skillCategory}, ${providerName}, ${durationMinutes}, ${notes || null})
  `

  revalidatePath("/cart")
  return { success: true }
}

export async function removeFromCart(itemId: string) {
  const user = await getCurrentUser()
  if (!user) {
    return { error: "Please sign in" }
  }

  await sql`
    DELETE FROM cart_items WHERE id = ${itemId} AND user_id = ${user.id}
  `

  revalidatePath("/cart")
  return { success: true }
}

export async function updateCartItem(itemId: string, durationMinutes: number, notes: string) {
  const user = await getCurrentUser()
  if (!user) {
    return { error: "Please sign in" }
  }

  await sql`
    UPDATE cart_items 
    SET duration_minutes = ${durationMinutes}, notes = ${notes}, created_at = NOW()
    WHERE id = ${itemId} AND user_id = ${user.id}
  `

  revalidatePath("/cart")
  return { success: true }
}

export async function getCartItems() {
  const user = await getCurrentUser()
  if (!user) {
    return []
  }

  const items = await sql`
    SELECT * FROM cart_items WHERE user_id = ${user.id} ORDER BY created_at DESC
  `

  return items
}

export async function checkout(scheduledDates: Record<string, string>) {
  const user = await getCurrentUser()
  if (!user) {
    return { error: "Please sign in to checkout" }
  }

  const cartItems = await sql`
    SELECT * FROM cart_items WHERE user_id = ${user.id}
  `

  if (cartItems.length === 0) {
    return { error: "Your cart is empty" }
  }

  // Create skill sessions for each cart item
  for (const item of cartItems) {
    const scheduledDate = scheduledDates[item.id] ? new Date(scheduledDates[item.id]).toISOString() : null

    await sql`
      INSERT INTO skill_sessions (requester_id, provider_id, skill_name, skill_category, scheduled_date, duration_minutes, notes, status)
      VALUES (${user.id}, ${item.provider_id}, ${item.skill_name}, ${item.skill_category}, ${scheduledDate}, ${item.duration_minutes}, ${item.notes}, 'pending')
    `
  }

  // Clear the cart
  await sql`DELETE FROM cart_items WHERE user_id = ${user.id}`

  revalidatePath("/cart")
  revalidatePath("/dashboard")

  return { success: true }
}

export async function getUserSessions() {
  const user = await getCurrentUser()
  if (!user) {
    return []
  }

  const sessions = await sql`
    SELECT * FROM skill_sessions 
    WHERE requester_id = ${user.id} OR provider_id = ${user.id}
    ORDER BY created_at DESC
  `

  return sessions
}
