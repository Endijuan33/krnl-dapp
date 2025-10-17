"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { WorkflowBuilder } from "@/components/dapp/workflow-builder"
import { KernelSelector } from "@/components/dapp/kernel-selector"
import { WorkflowExecutor } from "@/components/dapp/workflow-executor"
import { WorkflowHistory } from "@/components/dapp/workflow-history"
import { Zap, Settings, Cpu, Play, History } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function DAppPage() {
  const [activeTab, setActiveTab] = useState("builder")
  const [selectedKernels, setSelectedKernels] = useState<string[]>([])
  const [workflowConfig, setWorkflowConfig] = useState<any>(null)

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">dApp Builder</h1>
                <p className="text-sm text-muted-foreground">Create and execute verified workflows</p>
              </div>
            </div>
          </div>
          <Link href="/">
            <Button variant="outline" className="gap-2 bg-transparent">
              ← Back to Dashboard
            </Button>
          </Link>
        </div>

        {/* Main Tabs */}
        <div className="space-y-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 gap-2 bg-secondary/50 p-1 rounded-lg">
              <TabsTrigger
                value="builder"
                className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground transition-all duration-300"
              >
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">Builder</span>
              </TabsTrigger>
              <TabsTrigger
                value="kernels"
                className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground transition-all duration-300"
              >
                <Cpu className="w-4 h-4" />
                <span className="hidden sm:inline">Kernels</span>
              </TabsTrigger>
              <TabsTrigger
                value="execute"
                className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground transition-all duration-300"
              >
                <Play className="w-4 h-4" />
                <span className="hidden sm:inline">Execute</span>
              </TabsTrigger>
              <TabsTrigger
                value="history"
                className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground transition-all duration-300"
              >
                <History className="w-4 h-4" />
                <span className="hidden sm:inline">History</span>
              </TabsTrigger>
            </TabsList>

            {/* Tab Contents */}
            <div className="mt-6">
              <TabsContent value="builder" className="space-y-4 animate-in fade-in duration-300">
                <WorkflowBuilder onConfigChange={setWorkflowConfig} />
              </TabsContent>

              <TabsContent value="kernels" className="space-y-4 animate-in fade-in duration-300">
                <KernelSelector selectedKernels={selectedKernels} onKernelsChange={setSelectedKernels} />
              </TabsContent>

              <TabsContent value="execute" className="space-y-4 animate-in fade-in duration-300">
                <WorkflowExecutor config={workflowConfig} kernels={selectedKernels} />
              </TabsContent>

              <TabsContent value="history" className="space-y-4 animate-in fade-in duration-300">
                <WorkflowHistory />
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </main>
  )
}
