import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { UserPlus, Search, Calendar, Star, ArrowRight } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Your Profile",
    description:
      "Sign up and build your profile. List the skills you can teach and the ones you're eager to learn. Add your availability and interests.",
  },
  {
    number: "02",
    icon: Search,
    title: "Find Your Match",
    description:
      "Browse through available skills or search for specific subjects. Filter by category, rating, and availability to find the perfect skill partner.",
  },
  {
    number: "03",
    icon: Calendar,
    title: "Schedule a Session",
    description:
      "Send a session request to your chosen skill provider. Coordinate times that work for both of you through our scheduling system.",
  },
  {
    number: "04",
    icon: Star,
    title: "Learn & Review",
    description:
      "Meet for your skill exchange session. Afterward, leave a review to help others find great partners and track your progress.",
  },
]

const faqs = [
  {
    question: "Is SkillSwap free to use?",
    answer:
      "Yes! SkillSwap is completely free for all students. Our mission is to facilitate peer learning without any barriers.",
  },
  {
    question: "How do I ensure quality sessions?",
    answer:
      "All users are verified students, and our rating system helps you find highly-rated skill providers. You can also read reviews before booking.",
  },
  {
    question: "Can I both teach and learn?",
    answer: "That's the heart of SkillSwap. You can offer skills you're good at while learning new ones from others.",
  },
  {
    question: "How are sessions conducted?",
    answer:
      "Sessions can be in-person or virtual, depending on what works best for both parties. Our messaging system helps coordinate logistics.",
  },
]

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">How SkillSwap Works</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Getting started is easy. Follow these simple steps to begin your skill exchange journey.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent -translate-x-8" />
                )}
                <Card className="bg-card border-border h-full">
                  <CardContent className="p-6">
                    <div className="text-5xl font-bold text-primary/20 mb-4">{step.number}</div>
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <step.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-8">
            Join the SkillSwap community today and start exchanging skills with fellow students.
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Create Your Account
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-card/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="bg-card border-border">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
