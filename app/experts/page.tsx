import { ExpertDashboard } from "@/components/expert-dashboard"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { mockIterationData, allIterationsData, mockFinalSummary } from "@/lib/mock-data"

export default function ExpertsPage() {
  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Expert Optimization</h1>
            <p className="text-muted-foreground">AI-driven kernel configuration optimization results</p>
          </div>
        </div>

        <ExpertDashboard 
          data={mockIterationData} 
          allIterations={allIterationsData}
          finalSummary={mockFinalSummary}
        />
      </div>
    </div>
  )
}
