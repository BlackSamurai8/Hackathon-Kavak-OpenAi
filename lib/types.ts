// Types for the FastAPI data structure

export interface Proposal {
  block_m: number
  block_n: number
  block_k: number
  num_warps: number
  num_stages: number
}

export interface Validation {
  valid: boolean
  reason?: string
  smem_kb?: number
}

export interface Execution {
  median_ms: number
  p90_ms: number
  correct: boolean
  max_abs_diff: number
}

export interface Expert {
  expert: string
  proposal: Proposal
  validation: Validation
  execution?: Execution
}

export interface BestOfIteration {
  expert: string
  config: Proposal
  latency_ms: number
}

export interface Improvement {
  previous_best_ms: number
  new_best_ms: number
  speedup_percent: number
}

export interface NoImprovement {
  current_best_ms: number
  iteration_best_ms: number
  reason: string
}

export interface Convergence {
  converged: boolean
  reason: string
}

export interface IterationData {
  iteration: number
  experts: Expert[]
  best_of_iteration: BestOfIteration
  improvement?: Improvement
  no_improvement?: NoImprovement
  convergence?: Convergence
}

export interface HistoryEntry {
  iteration: number
  best_latency_ms: number
  best_config: Proposal
  improvement_percent?: number
}

export interface FinalSummary {
  tuning_complete: boolean
  total_iterations: number
  total_evaluations: number
  final_best_config: Proposal
  final_best_latency_ms: number
  initial_best_latency_ms: number
  total_speedup_percent: number
  convergence_reason: string
  history: HistoryEntry[]
}

// Expert types for better type safety
export type ExpertType = 'throughput' | 'memory' | 'robustness'

// Validation status for UI
export type ValidationStatus = 'valid' | 'invalid' | 'pending'

// Performance metrics for display
export interface PerformanceMetrics {
  latency: number
  p90Latency: number
  accuracy: number
  memoryUsage: number
}

// Convergence status for UI
export type ConvergenceStatus = 'improving' | 'converged' | 'no_improvement'
