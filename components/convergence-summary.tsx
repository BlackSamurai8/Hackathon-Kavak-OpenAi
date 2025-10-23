"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { FinalSummary } from "@/lib/types"
import { CheckCircle2, Target, TrendingUp, Clock, Cpu, Award } from "lucide-react"
import { cn } from "@/lib/utils"

interface ConvergenceSummaryProps {
  summary: FinalSummary
}

export function ConvergenceSummary({ summary }: ConvergenceSummaryProps) {
  const totalImprovement = summary.total_speedup_percent
  const isSignificantImprovement = totalImprovement >= 5

  return (
    <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-primary/10">
          <Award className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Tuning Complete</h2>
          <p className="text-muted-foreground">
            Optimization process finished after {summary.total_iterations} iterations
          </p>
        </div>
        <Badge variant="default" className="bg-green-500 text-white ml-auto">
          <CheckCircle2 className="w-3 h-3 mr-1" />
          Converged
        </Badge>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-4 bg-background/50 rounded-lg">
          <div className="text-2xl font-bold text-primary">{summary.total_iterations}</div>
          <div className="text-sm text-muted-foreground">Iterations</div>
        </div>
        <div className="text-center p-4 bg-background/50 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{summary.total_evaluations}</div>
          <div className="text-sm text-muted-foreground">Evaluations</div>
        </div>
        <div className="text-center p-4 bg-background/50 rounded-lg">
          <div className="text-2xl font-bold text-green-600">
            {summary.final_best_latency_ms}ms
          </div>
          <div className="text-sm text-muted-foreground">Final Best</div>
        </div>
        <div className="text-center p-4 bg-background/50 rounded-lg">
          <div className={cn(
            "text-2xl font-bold",
            isSignificantImprovement ? "text-green-600" : "text-yellow-600"
          )}>
            +{totalImprovement}%
          </div>
          <div className="text-sm text-muted-foreground">Speedup</div>
        </div>
      </div>

      {/* Performance Improvement */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold">Performance Improvement</h3>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span className="text-sm font-medium text-green-600">
              {summary.initial_best_latency_ms - summary.final_best_latency_ms}ms faster
            </span>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Initial Performance</span>
            <span className="font-medium">{summary.initial_best_latency_ms}ms</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Final Performance</span>
            <span className="font-medium text-green-600">{summary.final_best_latency_ms}ms</span>
          </div>
          <Progress 
            value={Math.min(totalImprovement, 100)} 
            className="h-2"
          />
        </div>
      </div>

      {/* Final Configuration */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3">Optimal Configuration</h3>
        <div className="p-4 bg-background/50 rounded-lg border border-primary/20">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center">
              <div className="text-sm text-muted-foreground mb-1">Block M</div>
              <div className="text-lg font-bold">{summary.final_best_config.block_m}</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-muted-foreground mb-1">Block N</div>
              <div className="text-lg font-bold">{summary.final_best_config.block_n}</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-muted-foreground mb-1">Block K</div>
              <div className="text-lg font-bold">{summary.final_best_config.block_k}</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-muted-foreground mb-1">Warps</div>
              <div className="text-lg font-bold">{summary.final_best_config.num_warps}</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-muted-foreground mb-1">Stages</div>
              <div className="text-lg font-bold">{summary.final_best_config.num_stages}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Convergence Details */}
      <div className="p-4 bg-muted/20 rounded-lg">
        <div className="flex items-center gap-2 mb-2">
          <Target className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium">Convergence Details</span>
        </div>
        <p className="text-sm text-muted-foreground">
          {summary.convergence_reason}
        </p>
      </div>

      {/* Performance History Summary */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-3">Performance Timeline</h3>
        <div className="space-y-2">
          {summary.history.map((entry, index) => (
            <div key={entry.iteration} className="flex items-center justify-between p-3 bg-background/30 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold">
                  {entry.iteration}
                </div>
                <div>
                  <div className="font-medium">{entry.best_latency_ms}ms</div>
                  <div className="text-xs text-muted-foreground">
                    {entry.best_config.block_m}×{entry.best_config.block_n}×{entry.best_config.block_k}
                  </div>
                </div>
              </div>
              <div className="text-right">
                {entry.improvement_percent !== undefined && (
                  <div className={cn(
                    "text-sm font-medium",
                    entry.improvement_percent > 0 ? "text-green-600" : "text-muted-foreground"
                  )}>
                    {entry.improvement_percent > 0 ? '+' : ''}{entry.improvement_percent.toFixed(1)}%
                  </div>
                )}
                <div className="text-xs text-muted-foreground">
                  {index === summary.history.length - 1 ? 'Final' : 'Iteration'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
