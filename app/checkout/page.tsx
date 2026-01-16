import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { CheckoutContent } from "@/components/checkout-content"

export default async function CheckoutPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/signin")
  }

  return <CheckoutContent user={user} />
}
