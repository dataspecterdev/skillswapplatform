import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { CartContent } from "@/components/cart-content"

export default async function CartPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/signin")
  }

  return <CartContent />
}
