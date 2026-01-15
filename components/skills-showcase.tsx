import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star } from "lucide-react"

const popularSkills = [
  { name: "Math Tutoring", category: "Academic", students: 45 },
  { name: "Guitar Lessons", category: "Music", students: 32 },
  { name: "Python Programming", category: "Tech", students: 28 },
  { name: "Photography", category: "Creative", students: 24 },
  { name: "Spanish Language", category: "Language", students: 21 },
  { name: "Essay Writing", category: "Academic", students: 38 },
]

const featuredSwappers = [
  { name: "Alex M.", skill: "Web Development", rating: 4.9, sessions: 24, initials: "AM" },
  { name: "Sarah K.", skill: "Calculus", rating: 5.0, sessions: 31, initials: "SK" },
  { name: "Jordan P.", skill: "Piano", rating: 4.8, sessions: 18, initials: "JP" },
]

export function SkillsShowcase() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Popular Skills */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Popular Skills</h2>
            <p className="text-muted-foreground mb-8">Discover what students are teaching and learning right now.</p>

            <div className="flex flex-wrap gap-3">
              {popularSkills.map((skill, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="px-4 py-2 text-sm bg-muted hover:bg-primary/20 cursor-pointer transition-colors text-foreground"
                >
                  {skill.name}
                  <span className="ml-2 text-muted-foreground">({skill.students})</span>
                </Badge>
              ))}
            </div>
          </div>

          {/* Featured Swappers */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Top Swappers</h2>
            <p className="text-muted-foreground mb-8">Meet some of our most active skill sharers.</p>

            <div className="space-y-4">
              {featuredSwappers.map((swapper, index) => (
                <Card key={index} className="bg-card border-border">
                  <CardContent className="p-4 flex items-center gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-primary/20 text-primary">{swapper.initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{swapper.name}</h4>
                      <p className="text-sm text-muted-foreground">{swapper.skill}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-secondary text-secondary" />
                        <span className="font-semibold text-foreground">{swapper.rating}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{swapper.sessions} sessions</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
