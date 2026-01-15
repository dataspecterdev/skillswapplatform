import { sql } from "./db"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

// Simple hash function using Web Crypto API (bcrypt alternative for edge compatibility)
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const saltHex = Array.from(salt)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")

  const keyMaterial = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"])

  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: salt,
      iterations: 100000,
      hash: "SHA-256",
    },
    keyMaterial,
    256,
  )

  const hashHex = Array.from(new Uint8Array(derivedBits))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")

  return `${saltHex}:${hashHex}`
}

async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  const [saltHex, hashHex] = storedHash.split(":")
  if (!saltHex || !hashHex) return false

  const salt = new Uint8Array(saltHex.match(/.{2}/g)!.map((byte) => Number.parseInt(byte, 16)))
  const encoder = new TextEncoder()

  const keyMaterial = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"])

  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: salt,
      iterations: 100000,
      hash: "SHA-256",
    },
    keyMaterial,
    256,
  )

  const computedHash = Array.from(new Uint8Array(derivedBits))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")

  return computedHash === hashHex
}

function generateToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32))
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
}

export async function createUser(email: string, password: string, displayName: string) {
  // Check if user already exists
  const existingUser = await sql`
    SELECT id FROM users WHERE email = ${email.toLowerCase()}
  `

  if (existingUser.length > 0) {
    return { error: "An account with this email already exists" }
  }

  // Validate password strength
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters" }
  }

  // Hash password
  const passwordHash = await hashPassword(password)

  // Create user
  const newUser = await sql`
    INSERT INTO users (email, password_hash)
    VALUES (${email.toLowerCase()}, ${passwordHash})
    RETURNING id, email, created_at
  `

  if (newUser.length === 0) {
    return { error: "Failed to create account" }
  }

  // Create profile
  await sql`
    INSERT INTO profiles (user_id, display_name)
    VALUES (${newUser[0].id}, ${displayName})
  `

  // Create session
  const token = generateToken()
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days

  await sql`
    INSERT INTO sessions (user_id, token, expires_at)
    VALUES (${newUser[0].id}, ${token}, ${expiresAt.toISOString()})
  `

  // Set cookie
  const cookieStore = await cookies()
  cookieStore.set("session_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: expiresAt,
    path: "/",
  })

  return { success: true, userId: newUser[0].id }
}

export async function signIn(email: string, password: string) {
  // Find user
  const users = await sql`
    SELECT id, email, password_hash FROM users WHERE email = ${email.toLowerCase()}
  `

  if (users.length === 0) {
    return { error: "Invalid email or password" }
  }

  const user = users[0]

  // Verify password
  const isValid = await verifyPassword(password, user.password_hash)

  if (!isValid) {
    return { error: "Invalid email or password" }
  }

  // Create new session
  const token = generateToken()
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days

  // Delete any existing sessions for this user
  await sql`DELETE FROM sessions WHERE user_id = ${user.id}`

  await sql`
    INSERT INTO sessions (user_id, token, expires_at)
    VALUES (${user.id}, ${token}, ${expiresAt.toISOString()})
  `

  // Set cookie
  const cookieStore = await cookies()
  cookieStore.set("session_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: expiresAt,
    path: "/",
  })

  return { success: true, userId: user.id }
}

export async function signOut() {
  const cookieStore = await cookies()
  const token = cookieStore.get("session_token")?.value

  if (token) {
    await sql`DELETE FROM sessions WHERE token = ${token}`
    cookieStore.delete("session_token")
  }
}

export async function getCurrentUser() {
  const cookieStore = await cookies()
  const token = cookieStore.get("session_token")?.value

  if (!token) {
    return null
  }

  const sessions = await sql`
    SELECT s.user_id, s.expires_at, u.email, p.display_name, p.avatar_url, p.bio, p.skills_offered, p.skills_sought
    FROM sessions s
    JOIN users u ON s.user_id = u.id
    LEFT JOIN profiles p ON u.id = p.user_id
    WHERE s.token = ${token} AND s.expires_at > NOW()
  `

  if (sessions.length === 0) {
    return null
  }

  return {
    id: sessions[0].user_id,
    email: sessions[0].email,
    displayName: sessions[0].display_name,
    avatarUrl: sessions[0].avatar_url,
    bio: sessions[0].bio,
    skillsOffered: sessions[0].skills_offered || [],
    skillsSought: sessions[0].skills_sought || [],
  }
}

export async function requireAuth() {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/signin")
  }
  return user
}
