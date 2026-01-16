"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, Star, Clock, Filter, Check } from "lucide-react"
import { useState } from "react"
import { useCart } from "@/lib/cart-context"

const categories = ["All", "Academic", "Music", "Tech", "Creative", "Languages", "Sports", "Soft Skills"]

const skills = [
  // Academic Skills
  {
    id: "calc-tutor",
    name: "Calculus Tutoring",
    category: "Academic",
    provider: "Sarah K.",
    rating: 5.0,
    sessions: 31,
    initials: "SK",
    description: "AP Calculus AB/BC help, derivatives, integrals, and exam prep.",
  },
  {
    id: "algebra-precalc",
    name: "Algebra & Pre-Calc Help",
    category: "Academic",
    provider: "David L.",
    rating: 4.9,
    sessions: 45,
    initials: "DL",
    description: "Master algebra fundamentals and prepare for calculus.",
  },
  {
    id: "physics-tutor",
    name: "Physics Tutoring",
    category: "Academic",
    provider: "Nina R.",
    rating: 4.8,
    sessions: 28,
    initials: "NR",
    description: "AP Physics, mechanics, electricity, and problem-solving strategies.",
  },
  {
    id: "chemistry-help",
    name: "Chemistry Help",
    category: "Academic",
    provider: "Raj P.",
    rating: 4.7,
    sessions: 22,
    initials: "RP",
    description: "General and AP Chemistry, lab concepts, and exam prep.",
  },
  {
    id: "biology-tutor",
    name: "Biology Tutoring",
    category: "Academic",
    provider: "Lily M.",
    rating: 4.9,
    sessions: 19,
    initials: "LM",
    description: "AP Biology, genetics, ecology, and lab report writing.",
  },
  {
    id: "essay-writing",
    name: "Essay Writing",
    category: "Academic",
    provider: "Jordan P.",
    rating: 4.8,
    sessions: 35,
    initials: "JP",
    description: "College essay help, thesis development, and editing.",
  },
  {
    id: "apush-study",
    name: "APUSH Study Sessions",
    category: "Academic",
    provider: "Marcus W.",
    rating: 4.6,
    sessions: 17,
    initials: "MW",
    description: "AP US History review, DBQ practice, and timeline mastery.",
  },
  {
    id: "statistics-help",
    name: "Statistics Help",
    category: "Academic",
    provider: "Amy C.",
    rating: 4.8,
    sessions: 26,
    initials: "AC",
    description: "AP Statistics, probability, data analysis, and test prep.",
  },
  {
    id: "study-skills",
    name: "Study Skills Coaching",
    category: "Academic",
    provider: "Tina B.",
    rating: 4.9,
    sessions: 42,
    initials: "TB",
    description: "Note-taking, time management, test prep, and goal-setting.",
  },

  // Music Skills
  {
    id: "guitar-lessons",
    name: "Guitar Lessons",
    category: "Music",
    provider: "Mike T.",
    rating: 4.8,
    sessions: 22,
    initials: "MT",
    description: "Acoustic and electric guitar for beginners to intermediate.",
  },
  {
    id: "piano-basics",
    name: "Piano Basics",
    category: "Music",
    provider: "Grace H.",
    rating: 4.9,
    sessions: 30,
    initials: "GH",
    description: "Learn piano fundamentals, chords, and basic music theory.",
  },
  {
    id: "singing-vocal",
    name: "Singing & Vocal Training",
    category: "Music",
    provider: "Bella S.",
    rating: 4.7,
    sessions: 18,
    initials: "BS",
    description: "Breathing techniques, pitch control, and performance tips.",
  },
  {
    id: "drums-percussion",
    name: "Drums & Percussion",
    category: "Music",
    provider: "Jake D.",
    rating: 4.6,
    sessions: 14,
    initials: "JD",
    description: "Basic drumming, rhythm patterns, and coordination exercises.",
  },
  {
    id: "music-theory",
    name: "Music Theory",
    category: "Music",
    provider: "Oliver N.",
    rating: 4.8,
    sessions: 21,
    initials: "ON",
    description: "Understand scales, chords, progressions, and composition.",
  },

  // Tech Skills
  {
    id: "python-prog",
    name: "Python Programming",
    category: "Tech",
    provider: "Alex M.",
    rating: 4.9,
    sessions: 24,
    initials: "AM",
    description: "Learn Python basics, data structures, and simple projects.",
  },
  {
    id: "javascript-web",
    name: "JavaScript & Web Dev",
    category: "Tech",
    provider: "Kevin Z.",
    rating: 4.8,
    sessions: 29,
    initials: "KZ",
    description: "HTML, CSS, JavaScript fundamentals and building websites.",
  },
  {
    id: "java-prog",
    name: "Java Programming",
    category: "Tech",
    provider: "Chris L.",
    rating: 4.7,
    sessions: 20,
    initials: "CL",
    description: "AP Computer Science prep, OOP concepts, and algorithms.",
  },
  {
    id: "uiux-design",
    name: "UI/UX Design Basics",
    category: "Tech",
    provider: "Mia K.",
    rating: 4.9,
    sessions: 16,
    initials: "MK",
    description: "Figma basics, responsive design, and layout principles.",
  },
  {
    id: "video-editing",
    name: "Video Editing",
    category: "Tech",
    provider: "Tyler R.",
    rating: 4.6,
    sessions: 15,
    initials: "TR",
    description: "CapCut, Premiere basics, YouTube editing, and transitions.",
  },
  {
    id: "excel-sheets",
    name: "Excel & Google Sheets",
    category: "Tech",
    provider: "Susan W.",
    rating: 4.7,
    sessions: 23,
    initials: "SW",
    description: "Spreadsheet formulas, data organization, and productivity tips.",
  },

  // Creative Skills
  {
    id: "photography-basics",
    name: "Photography Basics",
    category: "Creative",
    provider: "Emma L.",
    rating: 4.7,
    sessions: 15,
    initials: "EL",
    description: "Camera settings, composition, and photo editing tips.",
  },
  {
    id: "digital-art",
    name: "Digital Art & Illustration",
    category: "Creative",
    provider: "Zoe F.",
    rating: 4.8,
    sessions: 19,
    initials: "ZF",
    description: "Learn digital drawing, Procreate, and illustration techniques.",
  },
  {
    id: "graphic-design",
    name: "Graphic Design",
    category: "Creative",
    provider: "Hannah J.",
    rating: 4.9,
    sessions: 27,
    initials: "HJ",
    description: "Canva, Photoshop basics, logo design, and poster creation.",
  },
  {
    id: "drawing-fundamentals",
    name: "Drawing Fundamentals",
    category: "Creative",
    provider: "Leo V.",
    rating: 4.6,
    sessions: 18,
    initials: "LV",
    description: "Sketching, shading, perspective, and portrait basics.",
  },
  {
    id: "theater-acting",
    name: "Theater & Acting",
    category: "Creative",
    provider: "Maya G.",
    rating: 4.8,
    sessions: 12,
    initials: "MG",
    description: "Monologue prep, stage presence, and audition techniques.",
  },

  // Language Skills
  {
    id: "spanish-conv",
    name: "Spanish Conversation",
    category: "Languages",
    provider: "Carlos R.",
    rating: 4.9,
    sessions: 28,
    initials: "CR",
    description: "Practice conversational Spanish with a native speaker.",
  },
  {
    id: "french-tutor",
    name: "French Tutoring",
    category: "Languages",
    provider: "Sophie D.",
    rating: 4.7,
    sessions: 21,
    initials: "SD",
    description: "French grammar, vocabulary, and conversation practice.",
  },
  {
    id: "mandarin-chinese",
    name: "Mandarin Chinese",
    category: "Languages",
    provider: "Wei L.",
    rating: 4.8,
    sessions: 16,
    initials: "WL",
    description: "Basic Mandarin, character writing, and pronunciation.",
  },

  // Sports & Wellness
  {
    id: "basketball-skills",
    name: "Basketball Skills",
    category: "Sports",
    provider: "Derek J.",
    rating: 4.8,
    sessions: 25,
    initials: "DJ",
    description: "Shooting drills, dribbling, defense, and game strategy.",
  },
  {
    id: "tennis-coaching",
    name: "Tennis Coaching",
    category: "Sports",
    provider: "Serena A.",
    rating: 4.9,
    sessions: 20,
    initials: "SA",
    description: "Serve technique, footwork, and match preparation.",
  },
  {
    id: "soccer-footwork",
    name: "Soccer Footwork",
    category: "Sports",
    provider: "Luis M.",
    rating: 4.7,
    sessions: 18,
    initials: "LM",
    description: "Dribbling, passing, shooting, and fitness drills.",
  },
  {
    id: "fitness-conditioning",
    name: "Fitness & Conditioning",
    category: "Sports",
    provider: "Sam T.",
    rating: 4.6,
    sessions: 32,
    initials: "ST",
    description: "Bodyweight workouts, stretching, and conditioning routines.",
  },
  {
    id: "mindfulness-stress",
    name: "Mindfulness & Stress Relief",
    category: "Sports",
    provider: "Ava P.",
    rating: 4.9,
    sessions: 14,
    initials: "AP",
    description: "Meditation, breathing exercises, and stress management for students.",
  },

  // Soft Skills
  {
    id: "public-speaking",
    name: "Public Speaking",
    category: "Soft Skills",
    provider: "Brandon C.",
    rating: 4.8,
    sessions: 22,
    initials: "BC",
    description: "Speech writing, delivery, debate practice, and confidence building.",
  },
  {
    id: "leadership-skills",
    name: "Leadership Skills",
    category: "Soft Skills",
    provider: "Rachel N.",
    rating: 4.9,
    sessions: 19,
    initials: "RN",
    description: "Team management, collaboration, and project leadership.",
  },
  {
    id: "org-productivity",
    name: "Organization & Productivity",
    category: "Soft Skills",
    provider: "Ian S.",
    rating: 4.7,
    sessions: 26,
    initials: "IS",
    description: "Planners, task apps, calendars, and productivity systems.",
  },
  {
    id: "financial-literacy",
    name: "Financial Literacy",
    category: "Soft Skills",
    provider: "Jessica H.",
    rating: 4.8,
    sessions: 15,
    initials: "JH",
    description: "Budgeting basics, saving strategies, and credit fundamentals.",
  },
]

export function ExploreContent() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [addedItems, setAddedItems] = useState<Set<string>>(new Set())
  const { addItem, items } = useCart()

  const filteredSkills = skills.filter((skill) => {
    const matchesCategory = activeCategory === "All" || skill.category === activeCategory
    const matchesSearch =
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.provider.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const isInCart = (id: string) => items.some((item) => item.id === id)

  const handleAddToCart = (skill: (typeof skills)[0]) => {
    addItem(skill)
    setAddedItems((prev) => new Set(prev).add(skill.id))
    // Reset the "Added" state after 2 seconds
    setTimeout(() => {
      setAddedItems((prev) => {
        const newSet = new Set(prev)
        newSet.delete(skill.id)
        return newSet
      })
    }, 2000)
  }

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Explore Skills</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Discover skills to learn or find opportunities to share your expertise.
          </p>

          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search skills, subjects, or tutors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-card border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <Button variant="outline" className="border-border text-foreground bg-transparent">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category, index) => (
              <Badge
                key={index}
                variant={activeCategory === category ? "default" : "secondary"}
                className={`px-4 py-2 cursor-pointer transition-colors ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-primary/20"
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results count */}
          <p className="text-muted-foreground mb-6">
            Showing {filteredSkills.length} skill{filteredSkills.length !== 1 ? "s" : ""}
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSkills.map((skill) => (
              <Card
                key={skill.id}
                className="bg-card border-border hover:border-primary/50 transition-all hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <Badge variant="secondary" className="bg-muted text-foreground">
                      {skill.category}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-secondary text-secondary" />
                      <span className="font-semibold text-foreground">{skill.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{skill.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{skill.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary/20 text-primary text-xs">{skill.initials}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-foreground">{skill.provider}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span className="text-xs">{skill.sessions} sessions</span>
                    </div>
                  </div>
                  <Button
                    className={`w-full mt-4 transition-all ${
                      addedItems.has(skill.id) || isInCart(skill.id)
                        ? "bg-green-600 hover:bg-green-700 text-white"
                        : "bg-primary hover:bg-primary/90 text-primary-foreground"
                    }`}
                    onClick={() => handleAddToCart(skill)}
                    disabled={addedItems.has(skill.id)}
                  >
                    {addedItems.has(skill.id) ? (
                      <>
                        <Check className="w-4 h-4 mr-2" />
                        Added to Cart
                      </>
                    ) : isInCart(skill.id) ? (
                      "Add Another Session"
                    ) : (
                      "Request Session"
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredSkills.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No skills found matching your search.</p>
              <Button
                variant="outline"
                className="mt-4 bg-transparent"
                onClick={() => {
                  setSearchQuery("")
                  setActiveCategory("All")
                }}
              >
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
