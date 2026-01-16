"use client"

import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Trash2, Calendar, Clock, ShoppingCart, Star } from "lucide-react"
import { useCart } from "@/lib/cart-context"

export function CartContent() {
  const { items, removeItem, updateItem, totalItems } = useCart()
  const router = useRouter()

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Explore
          </Link>

          <Card className="bg-card border-border text-center py-12">
            <CardContent>
              <ShoppingCart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h2 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground mb-6">Browse skills and add sessions to your cart</p>
              <Link href="/explore">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Explore Skills</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Continue Browsing
        </Link>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Your Cart</h1>
            <p className="text-muted-foreground">
              {totalItems} session{totalItems !== 1 ? "s" : ""} selected
            </p>
          </div>
          <Link href="/dashboard">
            <Image src="/images/amplify.webp" alt="SkillSwap" width={50} height={50} className="rounded-lg" />
          </Link>
        </div>

        <div className="space-y-4 mb-8">
          {items.map((item) => (
            <Card key={item.id} className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  {/* Session Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <Badge variant="secondary" className="bg-muted text-foreground mb-2">
                          {item.category}
                        </Badge>
                        <h3 className="text-xl font-semibold text-foreground">{item.name}</h3>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-secondary text-secondary" />
                        <span className="font-semibold text-foreground">{item.rating}</span>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm mb-3">{item.description}</p>
                    <div className="flex items-center gap-2">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary/20 text-primary text-xs">{item.initials}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-foreground">{item.provider}</span>
                    </div>
                  </div>

                  {/* Scheduling */}
                  <div className="md:w-64 space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor={`date-${item.id}`} className="text-foreground flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Preferred Date
                      </Label>
                      <Input
                        id={`date-${item.id}`}
                        type="date"
                        value={item.scheduledDate || ""}
                        onChange={(e) => updateItem(item.id, { scheduledDate: e.target.value })}
                        className="bg-background border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`time-${item.id}`} className="text-foreground flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Preferred Time
                      </Label>
                      <Input
                        id={`time-${item.id}`}
                        type="time"
                        value={item.scheduledTime || ""}
                        onChange={(e) => updateItem(item.id, { scheduledTime: e.target.value })}
                        className="bg-background border-border text-foreground"
                      />
                    </div>
                  </div>

                  {/* Remove Button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Checkout Section */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between text-muted-foreground">
              <span>Total Sessions</span>
              <span className="text-foreground font-semibold">{totalItems}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Platform Fee</span>
              <span className="text-green-500 font-semibold">Free</span>
            </div>
            <div className="border-t border-border pt-4">
              <div className="flex justify-between text-lg font-semibold">
                <span className="text-foreground">Total</span>
                <span className="text-primary">Skill Exchange</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                SkillSwap uses a skill exchange model - no money required!
              </p>
            </div>
            <Button
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={() => router.push("/checkout")}
            >
              Proceed to Checkout
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
