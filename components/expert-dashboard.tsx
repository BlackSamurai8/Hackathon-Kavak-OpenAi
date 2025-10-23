"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ExpertCard } from "./expert-card"
import { BestConfig } from "./best-config"
import { IterationHistory } from "./iteration-history"
import { ImprovementTracking } from "./improvement-tracking"
import { ConvergenceSummary } from "./convergence-summary"
import { IterationData, FinalSummary, ConvergenceStatus } from "@/lib/types"
import { RefreshCw, Download, BarChart3, Settings, History, Target } from "lucide-react"

interface ExpertDashboardProps {
  data?: IterationData
  finalSummary?: FinalSummary
  allIterations?: IterationData[]
  onRefresh?: () => void
  isLoading?: boolean
}

export function ExpertDashboard({ 
  data, 
  finalSummary, 
  allIterations = [], 
  onRefresh, 
  isLoading = false 
}: ExpertDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedIteration, setSelectedIteration] = useState<number | null>(null)

  // Determine convergence status
  const getConvergenceStatus = (): ConvergenceStatus => {
    if (finalSummary?.tuning_complete) return 'converged'
    if (data?.no_improvement) return 'no_improvement'
    return 'improving'
  }

  // Get current iteration data
  const currentData = selectedIteration 
    ? allIterations.find(iter => iter.iteration === selectedIteration) || data
    : data

  if (!data && !finalSummary) {
    return (
      <Card className="p-12 text-center border-border/50 shadow-sm">
        <div className="space-y-4">
          <BarChart3 className="w-16 h-16 text-muted-foreground mx-auto" />
          <div>
            <h3 className="text-xl font-semibold">No Expert Data Available</h3>
            <p className="text-muted-foreground mt-2">
              Connect to your FastAPI backend to view expert optimization results
            </p>
          </div>
          {onRefresh && (
            <Button onClick={onRefresh} disabled={isLoading}>
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Loading...
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh Data
                </>
              )}
            </Button>
          )}
        </div>
      </Card>
    )
  }

  // If we have final summary, show convergence summary
  if (finalSummary && !currentData) {
    return <ConvergenceSummary summary={finalSummary} />
  }

  if (!currentData) return null

  const validExperts = currentData.experts.filter(expert => expert.validation.valid)
  const invalidExperts = currentData.experts.filter(expert => !expert.validation.valid)
  const executedExperts = currentData.experts.filter(expert => expert.execution !== undefined)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Expert Optimization Dashboard</h1>
          <p className="text-muted-foreground">
            Iteration {currentData.iteration} - {currentData.experts.length} expert configurations analyzed
            {finalSummary && ` (${finalSummary.total_iterations} total iterations)`}
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-sm">
            {validExperts.length} Valid
          </Badge>
          <Badge variant="outline" className="text-sm">
            {executedExperts.length} Executed
          </Badge>
          {onRefresh && (
            <Button
              variant="outline"
              size="sm"
              onClick={onRefresh}
              disabled={isLoading}
            >
              {isLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
            </Button>
          )}
        </div>
      </div>

      {/* Iteration Selection */}
      {allIterations.length > 1 && (
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">View Iteration:</span>
            <div className="flex gap-2">
              {allIterations.map((iteration) => (
                <Button
                  key={iteration.iteration}
                  variant={selectedIteration === iteration.iteration ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedIteration(iteration.iteration)}
                >
                  Iteration {iteration.iteration}
                </Button>
              ))}
              <Button
                variant={selectedIteration === null ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedIteration(null)}
              >
                Current
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Improvement Tracking */}
      <ImprovementTracking
        improvement={currentData.improvement}
        noImprovement={currentData.no_improvement}
        currentIteration={currentData.iteration}
      />

      {/* Best Configuration */}
      <BestConfig bestConfig={currentData.best_of_iteration} />

      {/* Iteration History */}
      {finalSummary && (
        <IterationHistory
          history={finalSummary.history}
          currentIteration={currentData.iteration}
          convergenceStatus={getConvergenceStatus()}
          convergenceReason={finalSummary.convergence_reason}
        />
      )}

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="valid" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Valid Configs ({validExperts.length})
          </TabsTrigger>
          <TabsTrigger value="all" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            All Configs ({currentData.experts.length})
          </TabsTrigger>
          {finalSummary && (
            <TabsTrigger value="summary" className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              Final Summary
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {validExperts.map((expert, index) => (
              <ExpertCard
                key={`${expert.expert}-${index}`}
                expert={expert}
                isBest={expert.expert === data.best_of_iteration.expert}
              />
            ))}
          </div>
          
          {invalidExperts.length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-4 text-muted-foreground">
                Invalid Configurations ({invalidExperts.length})
              </h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {invalidExperts.map((expert, index) => (
                  <ExpertCard
                    key={`${expert.expert}-${index}`}
                    expert={expert}
                  />
                ))}
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="valid" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {validExperts.map((expert, index) => (
              <ExpertCard
                key={`${expert.expert}-${index}`}
                expert={expert}
                isBest={expert.expert === data.best_of_iteration.expert}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {currentData.experts.map((expert, index) => (
              <ExpertCard
                key={`${expert.expert}-${index}`}
                expert={expert}
                isBest={expert.expert === currentData.best_of_iteration.expert}
              />
            ))}
          </div>
        </TabsContent>

        {finalSummary && (
          <TabsContent value="summary" className="space-y-4">
            <ConvergenceSummary summary={finalSummary} />
          </TabsContent>
        )}
      </Tabs>

      {/* Summary Stats */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Summary Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{currentData.iteration}</div>
            <div className="text-sm text-muted-foreground">Iteration</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{validExperts.length}</div>
            <div className="text-sm text-muted-foreground">Valid Configs</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{executedExperts.length}</div>
            <div className="text-sm text-muted-foreground">Executed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">
              {currentData.best_of_iteration.latency_ms}ms
            </div>
            <div className="text-sm text-muted-foreground">Best Latency</div>
          </div>
        </div>
      </Card>
    </div>
  )
}
