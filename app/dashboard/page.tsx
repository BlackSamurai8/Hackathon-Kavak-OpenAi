import { PerformanceDashboard } from "@/components/performance-dashboard"
import { ExpertDashboard } from "@/components/expert-dashboard"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, BarChart3, Cpu } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { mockIterationData, allIterationsData, mockFinalSummary } from "@/lib/mock-data"

export default function DashboardPage() {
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
            <h1 className="text-3xl font-bold">Performance Dashboard</h1>
            <p className="text-muted-foreground">Kernel comparison and expert optimization results</p>
          </div>
        </div>

        <Tabs defaultValue="benchmark" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="benchmark" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Benchmark Results
            </TabsTrigger>
            <TabsTrigger value="experts" className="flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              Expert Optimization
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="benchmark" className="mt-6">
            <PerformanceDashboard />
          </TabsContent>
          
          <TabsContent value="experts" className="mt-6">
            <ExpertDashboard 
              data={mockIterationData} 
              allIterations={allIterationsData}
              finalSummary={mockFinalSummary}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
