"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Trash2 } from "lucide-react"

interface WorkflowStep {
  id: string
  name: string
  type: "HTTP" | "EVM_READ" | "EVM_ENCODER" | "BUNDLE"
  image: string
  config: Record<string, unknown>
}

interface WorkflowBuilderProps {
  onConfigChange: (config: Record<string, unknown>) => void
}

export function WorkflowBuilder({ onConfigChange }: WorkflowBuilderProps) {
  const [chainId, setChainId] = useState("11155111") // Sepolia
  const [sender, setSender] = useState("")
  const [delegate, setDelegate] = useState("")
  const [targetContract, setTargetContract] = useState("")
  const [functionSignature, setFunctionSignature] = useState("")
  const [steps, setSteps] = useState<WorkflowStep[]>([])
  const [newStepName, setNewStepName] = useState("")
  const [newStepType, setNewStepType] = useState<WorkflowStep["type"]>("HTTP")

  const addStep = () => {
    if (!newStepName) return

    const newStep: WorkflowStep = {
      id: Date.now().toString(),
      name: newStepName,
      type: newStepType,
      image: "",
      config: {},
    }

    setSteps([...steps, newStep])
    setNewStepName("")
  }

  const removeStep = (id: string) => {
    setSteps(steps.filter((s) => s.id !== id))
  }

  const updateStep = (id: string, updates: Partial<WorkflowStep>) => {
    setSteps(steps.map((s) => (s.id === id ? { ...s, ...updates } : s)))
  }

  const generateConfig = () => {
    const config: Record<string, unknown> = {
      chain_id: Number.parseInt(chainId),
      sender,
      delegate: delegate || undefined,
      target: {
        contract: targetContract,
        function: functionSignature,
        authData_result: "${construct-property-analysis-evm.result}",
        parameters: [],
      },
      sponsor_execution_fee: true,
      value: "0",
      rpc_url: "https://1rpc.io/sepolia",
      bundler_url: "https://api.pimlico.io/v2/sepolia/rpc",
      paymaster_url: "https://api.pimlico.io/v2/sepolia/rpc",
      workflow: {
        name: "KRNL Workflow",
        version: "1.0.0",
        steps: steps.map((step) => ({
          name: step.name,
          type: step.type,
          image: step.image,
          config: step.config,
          inputs: {},
          outputs: [],
        })),
      },
    }

    onConfigChange(config)
    return config
  }

  return (
    <div className="space-y-6">
      {/* Basic Info Card */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Basic Configuration</CardTitle>
          <CardDescription>Set up the workflow execution context</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-slate-300">Chain ID</Label>
              <div className="p-3 bg-slate-700 border border-slate-600 rounded-md text-white font-medium">
                Sepolia Testnet (11155111)
              </div>
            </div>
            <div>
              <Label className="text-slate-300">Sender Address</Label>
              <Input
                placeholder="0x..."
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
              />
            </div>
          </div>

          <div>
            <Label className="text-slate-300">Delegate Address (Optional)</Label>
            <Input
              placeholder="0x... (for EIP-7702)"
              value={delegate}
              onChange={(e) => setDelegate(e.target.value)}
              className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Target Contract Card */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Target Contract</CardTitle>
          <CardDescription>Specify the contract to call</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-slate-300">Contract Address</Label>
            <Input
              placeholder="0x..."
              value={targetContract}
              onChange={(e) => setTargetContract(e.target.value)}
              className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
            />
          </div>

          <div>
            <Label className="text-slate-300">Function Signature</Label>
            <Input
              placeholder="functionName(address,uint256)"
              value={functionSignature}
              onChange={(e) => setFunctionSignature(e.target.value)}
              className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Workflow Steps Card */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Workflow Steps</CardTitle>
          <CardDescription>Add execution steps to your workflow</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add Step Form */}
          <div className="flex gap-2 p-4 bg-slate-700 rounded-lg">
            <Input
              placeholder="Step name"
              value={newStepName}
              onChange={(e) => setNewStepName(e.target.value)}
              className="bg-slate-600 border-slate-500 text-white placeholder:text-slate-400"
            />
            <Select value={newStepType} onValueChange={(v) => setNewStepType(v as WorkflowStep["type"])}>
              <SelectTrigger className="w-40 bg-slate-600 border-slate-500 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="HTTP">HTTP</SelectItem>
                <SelectItem value="EVM_READ">EVM Read</SelectItem>
                <SelectItem value="EVM_ENCODER">EVM Encoder</SelectItem>
                <SelectItem value="BUNDLE">Bundle</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={addStep} size="sm" className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {/* Steps List */}
          <div className="space-y-2">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                <div className="flex-1">
                  <p className="text-white font-medium">
                    {index + 1}. {step.name}
                  </p>
                  <p className="text-sm text-slate-400">{step.type}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeStep(step.id)}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>

          {steps.length === 0 && <p className="text-slate-400 text-center py-4">No steps added yet</p>}
        </CardContent>
      </Card>

      {/* Generate Config Button */}
      <Button onClick={generateConfig} className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg">
        Generate Workflow Configuration
      </Button>
    </div>
  )
}
