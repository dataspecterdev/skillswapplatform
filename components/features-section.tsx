import { Card, CardContent } from "@/components/ui/card"
import { Users, Calendar, MessageSquare, Award, Shield, Sparkles } from "lucide-react"

const features = [
  {
    icon: Users,
    title: "Create Your Profile",
    description:
      "Showcase the skills you can teach and the ones you want to learn. Find perfect matches in your student community.",
    color: "text-primary",
  },
  {
    icon: Calendar,
    title: "Schedule Sessions",
    description:
      "Book skill exchange sessions that fit your schedule. Our smart system helps coordinate times that work for everyone.",
    color: "text-secondary",
  },
  {
    icon: MessageSquare,
    title: "Connect & Communicate",
    description:
      "Message your skill partners, coordinate sessions, and build lasting connections with fellow learners.",
    color: "text-accent",
  },
  {
    icon: Award,
    title: "Earn Achievements",
    description: "Gain badges and recognition as you teach and learn. Track your progress and celebrate milestones.",
    color: "text-primary",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Built with student privacy in mind. Verified users, secure messaging, and admin oversight.",
    color: "text-secondary",
  },
  {
    icon: Sparkles,
    title: "Rate & Review",
    description: "Provide feedback after each exchange. Help others find great skill partners through honest reviews.",
    color: "text-accent",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Everything You Need to Exchange Skills
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            SkillSwap provides all the tools students need to share knowledge, grow together, and amplify their impact.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card border-border hover:border-primary/50 transition-colors group">
              <CardContent className="p-6">
                <div
                  className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
