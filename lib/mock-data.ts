import { IterationData, FinalSummary } from "./types"

export const mockIterationData: IterationData = {
  "iteration": 1,
  "experts": [
    {
      "expert": "throughput",
      "proposal": {
        "block_m": 256,
        "block_n": 256,
        "block_k": 64,
        "num_warps": 8,
        "num_stages": 4
      },
      "validation": {
        "valid": false,
        "reason": "SMEM 256.0KB > 96.0KB"
      }
    },
    {
      "expert": "memory",
      "proposal": {
        "block_m": 64,
        "block_n": 64,
        "block_k": 16,
        "num_warps": 2,
        "num_stages": 1
      },
      "validation": {
        "valid": true,
        "smem_kb": 4.0
      },
      "execution": {
        "median_ms": 52.34,
        "p90_ms": 57.21,
        "correct": true,
        "max_abs_diff": 1.8e-03
      }
    },
    {
      "expert": "robustness",
      "proposal": {
        "block_m": 128,
        "block_n": 128,
        "block_k": 32,
        "num_warps": 2,
        "num_stages": 2
      },
      "validation": {
        "valid": true,
        "smem_kb": 32.0
      },
      "execution": {
        "median_ms": 45.67,
        "p90_ms": 50.12,
        "correct": true,
        "max_abs_diff": 1.5e-03
      }
    }
  ],
  "best_of_iteration": {
    "expert": "robustness",
    "config": {
      "block_m": 128,
      "block_n": 128,
      "block_k": 32,
      "num_warps": 2,
      "num_stages": 2
    },
    "latency_ms": 45.67
  }
}

export const mockIterationData2: IterationData = {
  "iteration": 2,
  "experts": [
    {
      "expert": "throughput",
      "proposal": {
        "block_m": 128,
        "block_n": 128,
        "block_k": 64,
        "num_warps": 8,
        "num_stages": 3
      },
      "validation": {
        "valid": true,
        "smem_kb": 72.0
      },
      "execution": {
        "median_ms": 43.21,
        "p90_ms": 47.89,
        "correct": true,
        "max_abs_diff": 2.1e-03
      }
    },
    {
      "expert": "memory",
      "proposal": {
        "block_m": 64,
        "block_n": 128,
        "block_k": 32,
        "num_warps": 4,
        "num_stages": 2
      },
      "validation": {
        "valid": true,
        "smem_kb": 24.0
      },
      "execution": {
        "median_ms": 48.92,
        "p90_ms": 53.45,
        "correct": true,
        "max_abs_diff": 1.6e-03
      }
    },
    {
      "expert": "robustness",
      "proposal": {
        "block_m": 128,
        "block_n": 64,
        "block_k": 32,
        "num_warps": 4,
        "num_stages": 2
      },
      "validation": {
        "valid": true,
        "smem_kb": 24.0
      },
      "execution": {
        "median_ms": 46.78,
        "p90_ms": 51.23,
        "correct": true,
        "max_abs_diff": 1.4e-03
      }
    }
  ],
  "best_of_iteration": {
    "expert": "throughput",
    "config": {
      "block_m": 128,
      "block_n": 128,
      "block_k": 64,
      "num_warps": 8,
      "num_stages": 3
    },
    "latency_ms": 43.21
  },
  "improvement": {
    "previous_best_ms": 45.67,
    "new_best_ms": 43.21,
    "speedup_percent": 5.4
  }
}

export const mockIterationData3: IterationData = {
  "iteration": 3,
  "experts": [
    {
      "expert": "throughput",
      "proposal": {
        "block_m": 256,
        "block_n": 128,
        "block_k": 64,
        "num_warps": 8,
        "num_stages": 2
      },
      "validation": {
        "valid": true,
        "smem_kb": 80.0
      },
      "execution": {
        "median_ms": 44.12,
        "p90_ms": 48.67,
        "correct": true,
        "max_abs_diff": 1.9e-03
      }
    },
    {
      "expert": "memory",
      "proposal": {
        "block_m": 64,
        "block_n": 64,
        "block_k": 32,
        "num_warps": 4,
        "num_stages": 2
      },
      "validation": {
        "valid": true,
        "smem_kb": 16.0
      },
      "execution": {
        "median_ms": 49.34,
        "p90_ms": 54.21,
        "correct": true,
        "max_abs_diff": 1.7e-03
      }
    },
    {
      "expert": "robustness",
      "proposal": {
        "block_m": 128,
        "block_n": 128,
        "block_k": 32,
        "num_warps": 4,
        "num_stages": 3
      },
      "validation": {
        "valid": true,
        "smem_kb": 48.0
      },
      "execution": {
        "median_ms": 44.89,
        "p90_ms": 49.56,
        "correct": true,
        "max_abs_diff": 1.6e-03
      }
    }
  ],
  "best_of_iteration": {
    "expert": "throughput",
    "config": {
      "block_m": 256,
      "block_n": 128,
      "block_k": 64,
      "num_warps": 8,
      "num_stages": 2
    },
    "latency_ms": 44.12
  },
  "no_improvement": {
    "current_best_ms": 43.21,
    "iteration_best_ms": 44.12,
    "reason": "No improvement (< 2% threshold)"
  },
  "convergence": {
    "converged": true,
    "reason": "No improvement for 2 consecutive iterations"
  }
}

export const mockFinalSummary: FinalSummary = {
  "tuning_complete": true,
  "total_iterations": 3,
  "total_evaluations": 9,
  "final_best_config": {
    "block_m": 128,
    "block_n": 128,
    "block_k": 64,
    "num_warps": 8,
    "num_stages": 3
  },
  "final_best_latency_ms": 43.21,
  "initial_best_latency_ms": 45.67,
  "total_speedup_percent": 5.4,
  "convergence_reason": "No improvement threshold met",
  "history": [
    {
      "iteration": 1,
      "best_latency_ms": 45.67,
      "best_config": {"block_m": 128, "block_n": 128, "block_k": 32, "num_warps": 2, "num_stages": 2}
    },
    {
      "iteration": 2,
      "best_latency_ms": 43.21,
      "best_config": {"block_m": 128, "block_n": 128, "block_k": 64, "num_warps": 8, "num_stages": 3},
      "improvement_percent": 5.4
    },
    {
      "iteration": 3,
      "best_latency_ms": 43.21,
      "best_config": {"block_m": 128, "block_n": 128, "block_k": 64, "num_warps": 8, "num_stages": 3},
      "improvement_percent": 0.0
    }
  ]
}

// All iterations data for comprehensive testing
export const allIterationsData = [
  mockIterationData,
  mockIterationData2,
  mockIterationData3
]
