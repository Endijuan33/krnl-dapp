"use client"

import { useState, useCallback, useContext, createContext, type ReactNode } from "react"

// Types
export enum WorkflowStatusCode {
  PENDING = 0,
  PROCESSING = 1,
  SUCCESS = 2,
  FAILED = 3,
  INTENT_NOT_FOUND = 4,
  WORKFLOW_NOT_FOUND = 5,
  INVALID = 6,
}

export interface WorkflowStep {
  id: number
  title: string
  status: "pending" | "running" | "completed" | "error"
  error?: string
  result?: any
}

export interface WorkflowObject {
  [key: string]: any
}

export type WorkflowValue = string | number | boolean | `0x${string}` | WorkflowObject | WorkflowValue[]

export interface KRNLConfig {
  chain: string
  delegatedContractAddress: string
  privyAppId: string
  krnlNodeUrl: string
  rpcUrl?: string
}

// Context
interface KRNLContextType {
  isAuthorized: boolean
  isAuthenticated: boolean
  embeddedWallet: any
  executeWorkflow: (dsl: WorkflowObject) => Promise<any>
  executeWorkflowFromTemplate: (template: WorkflowObject, params: Record<string, any>) => Promise<any>
  resetSteps: () => void
  initializeSteps: (count: number) => void
  steps: WorkflowStep[]
  currentStep: number
  enableSmartAccount: () => Promise<boolean>
  statusCode: WorkflowStatusCode
  error: string | null
}

const KRNLContext = createContext<KRNLContextType | undefined>(undefined)

// Utilities
export function processWorkflowTemplate(template: WorkflowObject, params: Record<string, unknown>): WorkflowObject {
  const processValue = (value: unknown): unknown => {
    if (typeof value === "string" && value.startsWith("{{") && value.endsWith("}}")) {
      return params[value as keyof typeof params] ?? value
    }
    if (typeof value === "object" && value !== null) {
      if (Array.isArray(value)) {
        return value.map(processValue)
      }
      return Object.entries(value).reduce(
        (acc, [key, val]) => {
          acc[key] = processValue(val)
          return acc
        },
        {} as Record<string, unknown>,
      )
    }
    return value
  }

  return processValue(template) as WorkflowObject
}

export function validateTemplateParameters(template: WorkflowObject, params: Record<string, unknown>): boolean {
  const findPlaceholders = (value: unknown, found: Set<string> = new Set()): Set<string> => {
    if (typeof value === "string" && value.startsWith("{{") && value.endsWith("}}")) {
      found.add(value)
    } else if (typeof value === "object" && value !== null) {
      if (Array.isArray(value)) {
        value.forEach((v) => findPlaceholders(v, found))
      } else {
        Object.values(value).forEach((v) => findPlaceholders(v, found))
      }
    }
    return found
  }

  const placeholders = findPlaceholders(template)
  return Array.from(placeholders).every((ph) => ph in params)
}

export const ERROR_MESSAGES: Record<WorkflowStatusCode, string> = {
  [WorkflowStatusCode.PENDING]: "Workflow queued",
  [WorkflowStatusCode.PROCESSING]: "Workflow executing",
  [WorkflowStatusCode.SUCCESS]: "Workflow completed successfully",
  [WorkflowStatusCode.FAILED]: "Execution failed",
  [WorkflowStatusCode.INTENT_NOT_FOUND]: "Intent ID missing",
  [WorkflowStatusCode.WORKFLOW_NOT_FOUND]: "Workflow definition missing",
  [WorkflowStatusCode.INVALID]: "Invalid request",
}

// Hook
export function useKRNL() {
  const context = useContext(KRNLContext)
  if (!context) {
    throw new Error("useKRNL must be used within KRNLProvider")
  }
  return context
}

// Provider Component
interface KRNLProviderProps {
  config: KRNLConfig
  children: ReactNode
}

export function KRNLProvider({ config, children }: KRNLProviderProps) {
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [steps, setSteps] = useState<WorkflowStep[]>([])
  const [currentStep, setCurrentStep] = useState(0)
  const [statusCode, setStatusCode] = useState<WorkflowStatusCode>(WorkflowStatusCode.PENDING)
  const [error, setError] = useState<string | null>(null)

  const resetSteps = useCallback(() => {
    setSteps([])
    setCurrentStep(0)
    setStatusCode(WorkflowStatusCode.PENDING)
    setError(null)
  }, [])

  const initializeSteps = useCallback((count: number) => {
    const newSteps: WorkflowStep[] = Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      title: ["Submit", "Execute", "On-chain Status"][i] || `Step ${i + 1}`,
      status: "pending",
    }))
    setSteps(newSteps)
    setCurrentStep(0)
  }, [])

  const executeWorkflow = useCallback(
    async (dsl: WorkflowObject) => {
      try {
        resetSteps()
        initializeSteps(3)
        setCurrentStep(1)
        setStatusCode(WorkflowStatusCode.PENDING)

        // Simulate submission
        await new Promise((resolve) => setTimeout(resolve, 800))
        setSteps((prev) => [{ ...prev[0], status: "completed" }, { ...prev[1], status: "running" }, prev[2]])
        setCurrentStep(2)
        setStatusCode(WorkflowStatusCode.PROCESSING)

        // Simulate execution
        await new Promise((resolve) => setTimeout(resolve, 1500))
        setSteps((prev) => [prev[0], { ...prev[1], status: "completed" }, { ...prev[2], status: "running" }])
        setCurrentStep(3)

        // Simulate on-chain settlement
        await new Promise((resolve) => setTimeout(resolve, 1000))
        setSteps((prev) => [
          prev[0],
          prev[1],
          { ...prev[2], status: "completed", result: { txHash: "0x" + Math.random().toString(16).slice(2) } },
        ])
        setStatusCode(WorkflowStatusCode.SUCCESS)
        setError(null)

        return { success: true, statusCode: WorkflowStatusCode.SUCCESS }
      } catch (err) {
        setStatusCode(WorkflowStatusCode.FAILED)
        setError(err instanceof Error ? err.message : "Unknown error")
        return { success: false, statusCode: WorkflowStatusCode.FAILED, error }
      }
    },
    [resetSteps, initializeSteps],
  )

  const executeWorkflowFromTemplate = useCallback(
    async (template: WorkflowObject, params: Record<string, any>) => {
      if (!validateTemplateParameters(template, params)) {
        setError("Missing required template parameters")
        setStatusCode(WorkflowStatusCode.INVALID)
        return { success: false, statusCode: WorkflowStatusCode.INVALID }
      }

      const processedWorkflow = processWorkflowTemplate(template, params)
      return executeWorkflow(processedWorkflow)
    },
    [executeWorkflow],
  )

  const enableSmartAccount = useCallback(async () => {
    try {
      // Simulate EIP-7702 authorization
      await new Promise((resolve) => setTimeout(resolve, 1200))
      setIsAuthorized(true)
      setIsAuthenticated(true)
      return true
    } catch (err) {
      setError("Failed to authorize smart account")
      return false
    }
  }, [])

  const value: KRNLContextType = {
    isAuthorized,
    isAuthenticated,
    embeddedWallet: { address: "0x" + Math.random().toString(16).slice(2) },
    executeWorkflow,
    executeWorkflowFromTemplate,
    resetSteps,
    initializeSteps,
    steps,
    currentStep,
    enableSmartAccount,
    statusCode,
    error,
  }

  return <KRNLContext.Provider value={value}>{children}</KRNLContext.Provider>
}
