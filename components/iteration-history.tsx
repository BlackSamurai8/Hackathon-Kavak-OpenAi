"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { HistoryEntry, ConvergenceStatus } from "@/lib/types"
import { TrendingUp, TrendingDown, Minus, CheckCircle2, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface IterationHistoryProps {
  history: HistoryEntry[]
  currentIteration: number
  convergenceStatus?: ConvergenceStatus
  convergenceReason?: string
}

export function IterationHistory({ 
  history, 
  currentIteration, 
  convergenceStatus = 'improving',
  convergenceReason 
}: IterationHistoryProps) {
  const maxLatency = Math.max(...history.map(h => h.best_latency_ms))
  const minLatency = Math.min(...history.map(h => h.best_latency_ms))
  const latencyRange = maxLatency - minLatency

  const getImprovementIcon = (improvement?: number) => {
    if (improvement === undefined) return <Minus className="w-4 h-4 text-muted-foreground" />
    if (improvement > 0) return <TrendingUp className="w-4 h-4 text-green-500" />
    if (improvement < 0) return <TrendingDown className="w-4 h-4 text-red-500" />
    return <Minus className="w-4 h-4 text-muted-foreground" />
  }

  const getImprovementColor = (improvement?: number) => {
    if (improvement === undefined) return "text-muted-foreground"
    if (improvement > 0) return "text-green-600"
    if (improvement < 0) return "text-red-600"
    return "text-muted-foreground"
  }

  const getConvergenceBadge = () => {
    switch (convergenceStatus) {
      case 'converged':
        return (
          <Badge variant="default" className="bg-green-500 text-white">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Converged
          </Badge>
        )
      case 'no_improvement':
        return (
          <Badge variant="secondary" className="bg-yellow-500 text-white">
            <AlertCircle className="w-3 h-3 mr-1" />
            No Improvement
          </Badge>
        )
      default:
        return (
          <Badge variant="outline" className="text-blue-600 border-blue-600">
            <TrendingUp className="w-3 h-3 mr-1" />
            Improving
          </Badge>
        )
    }
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold">Iteration History</h3>
          <p className="text-sm text-muted-foreground">
            Performance progression across {history.length} iterations
          </p>
        </div>
        {getConvergenceBadge()}
      </div>

      {convergenceReason && (
        <div className="mb-4 p-3 bg-muted/50 rounded-lg">
          <p className="text-sm text-muted-foreground">
            <strong>Status:</strong> {convergenceReason}
          </p>
        </div>
      )}

      <div className="space-y-4">
        {history.map((entry, index) => {
          const isCurrent = entry.iteration === currentIteration
          const normalizedLatency = latencyRange > 0 
            ? ((maxLatency - entry.best_latency_ms) / latencyRange) * 100 
            : 50

          return (
            <div key={entry.iteration} className="relative">
              <div className={cn(
                "flex items-center justify-between p-4 rounded-lg border transition-colors",
                isCurrent 
                  ? "bg-primary/5 border-primary/20 shadow-sm" 
                  : "bg-muted/20 border-border/40 hover:bg-muted/30"
              )}>
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold",
                    isCurrent 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-muted text-muted-foreground"
                  )}>
                    {entry.iteration}
                  </div>
                  
                  <div>
                    <div className="font-medium">
                      {entry.best_latency_ms}ms
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Best latency
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm font-medium">
                      {entry.best_config.block_m}×{entry.best_config.block_n}×{entry.best_config.block_k}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {entry.best_config.num_warps} warps, {entry.best_config.num_stages} stages
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {getImprovementIcon(entry.improvement_percent)}
                    <span className={cn(
                      "text-sm font-medium",
                      getImprovementColor(entry.improvement_percent)
                    )}>
                      {entry.improvement_percent !== undefined 
                        ? `${entry.improvement_percent > 0 ? '+' : ''}${entry.improvement_percent.toFixed(1)}%`
                        : '—'
                      }
                    </span>
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-2">
                <Progress 
                  value={normalizedLatency} 
                  className="h-1"
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Summary Stats */}
      <div className="mt-6 pt-4 border-t border-border/40">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-primary">
              {history.length}
            </div>
            <div className="text-xs text-muted-foreground">Total Iterations</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">
              {history[0]?.best_latency_ms.toFixed(1)}ms
            </div>
            <div className="text-xs text-muted-foreground">Initial Best</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-600">
              {history[history.length - 1]?.best_latency_ms.toFixed(1)}ms
            </div>
            <div className="text-xs text-muted-foreground">Final Best</div>
          </div>
        </div>
      </div>
    </Card>
  )
}
