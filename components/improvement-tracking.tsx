"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Improvement, NoImprovement } from "@/lib/types"
import { TrendingUp, TrendingDown, AlertTriangle, Target } from "lucide-react"
import { cn } from "@/lib/utils"

interface ImprovementTrackingProps {
  improvement?: Improvement
  noImprovement?: NoImprovement
  currentIteration: number
}

export function ImprovementTracking({ 
  improvement, 
  noImprovement, 
  currentIteration 
}: ImprovementTrackingProps) {
  const hasImprovement = improvement !== undefined
  const hasNoImprovement = noImprovement !== undefined

  if (!hasImprovement && !hasNoImprovement) {
    return null
  }

  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-primary/10">
          <Target className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">Performance Analysis</h3>
          <p className="text-sm text-muted-foreground">
            Iteration {currentIteration} results
          </p>
        </div>
      </div>

      {hasImprovement && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <Badge variant="default" className="bg-green-500 text-white">
              Performance Improved
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-muted/20 rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">Previous Best</div>
              <div className="text-xl font-bold text-muted-foreground">
                {improvement.previous_best_ms}ms
              </div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="text-sm text-green-600 mb-1">New Best</div>
              <div className="text-xl font-bold text-green-700">
                {improvement.new_best_ms}ms
              </div>
            </div>
          </div>

          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-green-600 mb-1">Speedup Achieved</div>
                <div className="text-2xl font-bold text-green-700">
                  +{improvement.speedup_percent}%
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-green-600 mb-1">Improvement</div>
                <div className="text-lg font-semibold text-green-700">
                  {improvement.previous_best_ms - improvement.new_best_ms}ms faster
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">Performance Gain</span>
              <span className="font-medium">{improvement.speedup_percent}%</span>
            </div>
            <Progress 
              value={Math.min(improvement.speedup_percent, 100)} 
              className="h-2"
            />
          </div>
        </div>
      )}

      {hasNoImprovement && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-yellow-500" />
            <Badge variant="secondary" className="bg-yellow-500 text-white">
              No Improvement
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-sm text-blue-600 mb-1">Current Best</div>
              <div className="text-xl font-bold text-blue-700">
                {noImprovement.current_best_ms}ms
              </div>
            </div>
            <div className="p-4 bg-muted/20 rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">Iteration Best</div>
              <div className="text-xl font-bold text-muted-foreground">
                {noImprovement.iteration_best_ms}ms
              </div>
            </div>
          </div>

          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="text-sm text-yellow-600 mb-2">
              <strong>Reason:</strong> {noImprovement.reason}
            </div>
            <div className="text-sm text-muted-foreground">
              The current best configuration remains optimal. Consider adjusting convergence criteria or exploring different expert strategies.
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <TrendingDown className="w-4 h-4" />
            <span>
              Performance difference: {Math.abs(noImprovement.current_best_ms - noImprovement.iteration_best_ms).toFixed(2)}ms
            </span>
          </div>
        </div>
      )}
    </Card>
  )
}
