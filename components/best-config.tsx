"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Clock, Zap, Memory, Shield } from "lucide-react"
import { BestOfIteration, ExpertType } from "@/lib/types"

interface BestConfigProps {
  bestConfig: BestOfIteration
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

export function BestConfig({ bestConfig }: BestConfigProps) {
  const Icon = expertIcons[bestConfig.expert as ExpertType] || Zap
  const colorClass = expertColors[bestConfig.expert as ExpertType] || "text-gray-500"

  return (
    <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 shadow-lg">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-primary/10">
            <Trophy className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Best Configuration</h2>
            <p className="text-muted-foreground">Iteration {bestConfig.expert} winner</p>
          </div>
        </div>
        
        <Badge variant="default" className="bg-primary text-primary-foreground">
          <Icon className="w-3 h-3 mr-1" />
          {bestConfig.expert}
        </Badge>
      </div>

      {/* Performance Highlight */}
      <div className="mb-6 p-4 bg-background/50 rounded-lg border border-primary/20">
        <div className="flex items-center gap-3">
          <Clock className="w-5 h-5 text-primary" />
          <div>
            <div className="text-sm text-muted-foreground">Latency</div>
            <div className="text-2xl font-bold text-primary">
              {bestConfig.latency_ms}ms
            </div>
          </div>
        </div>
      </div>

      {/* Configuration Details */}
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Configuration Parameters</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Block M</span>
              <span className="font-mono font-semibold">{bestConfig.config.block_m}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Block N</span>
              <span className="font-mono font-semibold">{bestConfig.config.block_n}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Block K</span>
              <span className="font-mono font-semibold">{bestConfig.config.block_k}</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Warps</span>
              <span className="font-mono font-semibold">{bestConfig.config.num_warps}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Stages</span>
              <span className="font-mono font-semibold">{bestConfig.config.num_stages}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Expert</span>
              <span className="font-semibold capitalize">{bestConfig.expert}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
