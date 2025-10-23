"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle, Clock, Memory, Zap, Shield } from "lucide-react"
import { cn } from "@/lib/utils"
import { Expert, ExpertType } from "@/lib/types"

interface ExpertCardProps {
  expert: Expert
  isBest?: boolean
}

const expertIcons: Record<ExpertType, React.ComponentType<{ className?: string }>> = {
  throughput: Zap,
  memory: Memory,
  robustness: Shield,
}

const expertColors: Record<ExpertType, string> = {
  throughput: "text-orange-500",
  memory: "text-blue-500", 
  robustness: "text-green-500",
}

const expertBgColors: Record<ExpertType, string> = {
  throughput: "bg-orange-50 border-orange-200",
  memory: "bg-blue-50 border-blue-200",
  robustness: "bg-green-50 border-green-200",
}

export function ExpertCard({ expert, isBest = false }: ExpertCardProps) {
  const Icon = expertIcons[expert.expert as ExpertType] || Zap
  const colorClass = expertColors[expert.expert as ExpertType] || "text-gray-500"
  const bgClass = expertBgColors[expert.expert as ExpertType] || "bg-gray-50 border-gray-200"
  
  const isValid = expert.validation.valid
  const hasExecution = expert.execution !== undefined

  return (
    <Card className={cn(
      "p-6 transition-all duration-200 hover:shadow-md",
      isBest && "ring-2 ring-primary ring-offset-2",
      bgClass
    )}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn("p-2 rounded-lg", isBest ? "bg-primary/10" : "bg-muted/50")}>
            <Icon className={cn("w-5 h-5", isBest ? "text-primary" : colorClass)} />
          </div>
          <div>
            <h3 className="font-semibold text-lg capitalize">{expert.expert}</h3>
            {isBest && (
              <Badge variant="default" className="mt-1">
                Best Configuration
              </Badge>
            )}
          </div>
        </div>
        
        {/* Validation Status */}
        <div className="flex items-center gap-2">
          {isValid ? (
            <CheckCircle2 className="w-5 h-5 text-green-500" />
          ) : (
            <XCircle className="w-5 h-5 text-red-500" />
          )}
          <span className={cn(
            "text-sm font-medium",
            isValid ? "text-green-600" : "text-red-600"
          )}>
            {isValid ? "Valid" : "Invalid"}
          </span>
        </div>
      </div>

      {/* Configuration */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-muted-foreground mb-2">Configuration</h4>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex justify-between">
            <span>Block M:</span>
            <span className="font-mono">{expert.proposal.block_m}</span>
          </div>
          <div className="flex justify-between">
            <span>Block N:</span>
            <span className="font-mono">{expert.proposal.block_n}</span>
          </div>
          <div className="flex justify-between">
            <span>Block K:</span>
            <span className="font-mono">{expert.proposal.block_k}</span>
          </div>
          <div className="flex justify-between">
            <span>Warps:</span>
            <span className="font-mono">{expert.proposal.num_warps}</span>
          </div>
          <div className="flex justify-between col-span-2">
            <span>Stages:</span>
            <span className="font-mono">{expert.proposal.num_stages}</span>
          </div>
        </div>
      </div>

      {/* Validation Details */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-muted-foreground mb-2">Validation</h4>
        {isValid ? (
          <div className="flex items-center gap-2 text-sm">
            <Memory className="w-4 h-4 text-blue-500" />
            <span>SMEM: {expert.validation.smem_kb}KB</span>
          </div>
        ) : (
          <div className="text-sm text-red-600">
            {expert.validation.reason}
          </div>
        )}
      </div>

      {/* Execution Results */}
      {hasExecution && expert.execution && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-muted-foreground">Performance</h4>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <div>
                <div className="text-xs text-muted-foreground">Median</div>
                <div className="font-mono text-sm">{expert.execution.median_ms}ms</div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <div>
                <div className="text-xs text-muted-foreground">P90</div>
                <div className="font-mono text-sm">{expert.execution.p90_ms}ms</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              {expert.execution.correct ? (
                <CheckCircle2 className="w-4 h-4 text-green-500" />
              ) : (
                <XCircle className="w-4 h-4 text-red-500" />
              )}
              <span className={expert.execution.correct ? "text-green-600" : "text-red-600"}>
                {expert.execution.correct ? "Correct" : "Incorrect"}
              </span>
            </div>
            
            <div className="text-muted-foreground">
              Max Diff: {expert.execution.max_abs_diff.toExponential(1)}
            </div>
          </div>
        </div>
      )}
    </Card>
  )
}
