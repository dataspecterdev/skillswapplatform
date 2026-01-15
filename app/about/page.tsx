import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { MapPin, School, Award, Users, Target, Heart } from "lucide-react"
import Image from "next/image"

const teamMembers = [
  {
    name: "Prathin Avula",
    role: "Team Lead & Developer",
    initials: "PA",
    description: "Passionate about creating technology solutions that empower students to learn and grow together.",
  },
  {
    name: "Mark Rigor",
    role: "Backend Developer",
    initials: "MR",
    description: "Focused on building robust and secure systems that protect user data and ensure smooth performance.",
  },
  {
    name: "Jeet Patel",
    role: "Frontend Developer",
    initials: "JP",
    description:
      "Dedicated to crafting intuitive and beautiful user interfaces that make skill sharing accessible to all.",
  },
  {
    name: "Arnav Gill",
    role: "UI/UX Designer",
    initials: "AG",
    description: "Committed to designing user experiences that inspire connection and facilitate meaningful exchanges.",
  },
]

const values = [
  {
    icon: Users,
    title: "Community First",
    description: "We believe in the power of peer-to-peer learning and building strong student communities.",
  },
  {
    icon: Target,
    title: "Amplify Impact",
    description: "Every skill shared creates ripples of positive change throughout our student community.",
  },
  {
    icon: Heart,
    title: "Inclusive Learning",
    description: "Everyone has something to teach and something to learn. We celebrate diverse talents.",
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">About Us</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We are a team of dedicated students from Newark Charter School, passionate about creating meaningful
              connections through skill sharing and peer-to-peer learning.
            </p>
          </div>
        </div>
      </section>

      {/* Chapter Info */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <School className="w-6 h-6 text-primary" />
                <span className="text-xl font-semibold text-foreground">Newark Charter School</span>
              </div>
              <div className="flex items-center gap-2 mb-6">
                <MapPin className="w-5 h-5 text-secondary" />
                <span className="text-muted-foreground">Newark, Delaware</span>
              </div>
              <div className="flex items-center gap-2 mb-8">
                <Award className="w-5 h-5 text-accent" />
                <span className="text-muted-foreground">Business Professionals of America</span>
              </div>
              <div className="p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
                <p className="text-lg font-semibold text-foreground mb-2">2026 Theme</p>
                <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  Amplify Your Impact
                </h3>
                <p className="text-muted-foreground mt-2">BPA Celebrates 60 Years of Excellence</p>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-xl" />
                <Image
                  src="/images/amplify.webp"
                  alt="Amplify Your Impact - BPA Celebrates 60 Years"
                  width={400}
                  height={400}
                  className="relative rounded-3xl shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="bg-card border-border text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The passionate students behind SkillSwap, working together to create a platform that connects learners and
              amplifies student impact.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-all hover:-translate-y-1 group"
              >
                <CardContent className="p-6 text-center">
                  <Avatar className="w-24 h-24 mx-auto mb-4 ring-4 ring-primary/20 group-hover:ring-primary/40 transition-all">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-primary-foreground text-2xl font-bold">
                      {member.initials}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-semibold text-foreground mb-1">{member.name}</h3>
                  <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-card/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            SkillSwap was created with a simple yet powerful vision: to empower students to share their unique talents
            and learn from one another. We believe that every student has something valuable to offer, whether it's
            tutoring in academics, teaching music, coding, or any other skill.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            By facilitating peer-to-peer skill exchanges, we're not just building a platform — we're building a
            community where students can <span className="text-primary font-semibold">amplify their impact</span> and
            grow together. This project represents our commitment to the BPA values of leadership, service, and
            professional excellence.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
