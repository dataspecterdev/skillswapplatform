"use client"

import type { User } from "@supabase/supabase-js"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ArrowLeft, Check, Loader2, Calendar, Clock, MessageSquare } from "lucide-react"
import { useCart } from "@/lib/cart-context"

interface CheckoutContentProps {
  user: User
}

export function CheckoutContent({ user }: CheckoutContentProps) {
  const { items, clearCart } = useCart()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [message, setMessage] = useState("")

  const displayName = user.user_metadata?.display_name || user.email?.split("@")[0] || "User"

  const handleSubmit = async () => {
    setLoading(true)
    // Simulate booking process
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setSuccess(true)
    setLoading(false)
    clearCart()
  }

  if (success) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
        <Card className="relative bg-card border-border max-w-md w-full">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center">
                <Check className="w-10 h-10 text-green-500" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">Sessions Requested!</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-muted-foreground">
              Your session requests have been sent to the skill providers. They will contact you to confirm the
              schedule.
            </p>
            <div className="space-y-3">
              <Link href="/dashboard">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Go to Dashboard
                </Button>
              </Link>
              <Link href="/explore">
                <Button variant="outline" className="w-full bg-transparent">
                  Continue Exploring
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (items.length === 0) {
    router.push("/cart")
    return null
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Cart
        </Link>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Checkout</h1>
            <p className="text-muted-foreground">Confirm your session requests</p>
          </div>
          <Image src="/images/amplify.webp" alt="SkillSwap" width={50} height={50} className="rounded-lg" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Session Details */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold text-foreground mb-4">Session Details</h2>
            {items.map((item) => (
              <Card key={item.id} className="bg-card border-border">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-primary/20 text-primary">{item.initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-foreground">{item.name}</h3>
                        <Badge variant="secondary" className="bg-muted text-foreground text-xs">
                          {item.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">with {item.provider}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        {item.scheduledDate && (
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(item.scheduledDate).toLocaleDateString()}
                          </span>
                        )}
                        {item.scheduledTime && (
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {item.scheduledTime}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Message to Providers */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Message to Providers (Optional)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Label htmlFor="message" className="sr-only">
                  Message
                </Label>
                <Textarea
                  id="message"
                  placeholder="Introduce yourself, share your learning goals, or ask any questions..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="bg-background border-border text-foreground placeholder:text-muted-foreground min-h-24"
                />
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="bg-card border-border sticky top-24">
              <CardHeader>
                <CardTitle className="text-foreground">Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Sessions</span>
                    <span className="text-foreground">{items.length}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Requester</span>
                    <span className="text-foreground">{displayName}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Email</span>
                    <span className="text-foreground text-sm">{user.email}</span>
                  </div>
                </div>
                <div className="border-t border-border pt-4">
                  <div className="flex justify-between text-lg font-semibold">
                    <span className="text-foreground">Cost</span>
                    <span className="text-green-500">Free Exchange</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Remember to offer your skills in return!</p>
                </div>
                <Button
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending Requests...
                    </>
                  ) : (
                    "Confirm & Request Sessions"
                  )}
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  By confirming, you agree to our skill exchange terms
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
