import { Suspense } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ExploreContent } from "@/components/explore-content"

export default function ExplorePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Suspense fallback={null}>
        <ExploreContent />
      </Suspense>
      <Footer />
    </main>
  )
}
