"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Circle } from "lucide-react"

interface Kernel {
  id: string
  name: string
  description: string
  category: string
  verified: boolean
  attestor: string
}

interface KernelSelectorProps {
  selectedKernels: string[]
  onKernelsChange: (kernels: string[]) => void
}

const AVAILABLE_KERNELS: Kernel[] = [
  {
    id: "oracle-price-feed",
    name: "Oracle Price Feed",
    description: "Fetch real-time price data from multiple sources",
    category: "Data",
    verified: true,
    attestor: "QmXxxx...",
  },
  {
    id: "ai-credit-score",
    name: "AI Credit Score",
    description: "Generate ML-based credit scores with signed proofs",
    category: "AI",
    verified: true,
    attestor: "QmYyyy...",
  },
  {
    id: "random-generator",
    name: "Verifiable Random Generator",
    description: "Generate cryptographically secure random numbers",
    category: "Utility",
    verified: true,
    attestor: "QmZzzz...",
  },
  {
    id: "cross-chain-bridge",
    name: "Cross-Chain Bridge",
    description: "Atomic cross-chain transaction execution",
    category: "Bridge",
    verified: true,
    attestor: "QmAaaa...",
  },
  {
    id: "carbon-offset",
    name: "Carbon Offset",
    description: "Calculate and mint carbon offset NFTs",
    category: "ESG",
    verified: true,
    attestor: "QmBbbb...",
  },
  {
    id: "nft-lootbox",
    name: "NFT Loot Box",
    description: "Generate randomized NFT rewards with verification",
    category: "NFT",
    verified: true,
    attestor: "QmCccc...",
  },
]

export function KernelSelector({ selectedKernels, onKernelsChange }: KernelSelectorProps) {
  const [kernels, setKernels] = useState<Kernel[]>(AVAILABLE_KERNELS)
  const [filter, setFilter] = useState<string>("all")

  const toggleKernel = (kernelId: string) => {
    const updated = selectedKernels.includes(kernelId)
      ? selectedKernels.filter((k) => k !== kernelId)
      : [...selectedKernels, kernelId]
    onKernelsChange(updated)
  }

  const filteredKernels =
    filter === "all" ? kernels : kernels.filter((k) => k.category.toLowerCase() === filter.toLowerCase())

  const categories = ["all", ...new Set(kernels.map((k) => k.category.toLowerCase()))]

  return (
    <div className="space-y-6">
      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={filter === cat ? "default" : "outline"}
            onClick={() => setFilter(cat)}
            className={filter === cat ? "bg-blue-600 hover:bg-blue-700" : "border-slate-600 text-slate-300"}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </Button>
        ))}
      </div>

      {/* Kernels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredKernels.map((kernel) => (
          <Card
            key={kernel.id}
            className={`cursor-pointer transition-all ${
              selectedKernels.includes(kernel.id)
                ? "bg-blue-900 border-blue-500 ring-2 ring-blue-500"
                : "bg-slate-800 border-slate-700 hover:border-slate-600"
            }`}
            onClick={() => toggleKernel(kernel.id)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-white flex items-center gap-2">
                    {selectedKernels.includes(kernel.id) ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-500" />
                    )}
                    {kernel.name}
                  </CardTitle>
                  <CardDescription className="text-slate-400">{kernel.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="border-slate-600 text-slate-300">
                  {kernel.category}
                </Badge>
                {kernel.verified && <Badge className="bg-green-900 text-green-200 border-green-700">Verified</Badge>}
              </div>
              <p className="text-xs text-slate-500">Attestor: {kernel.attestor}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Selected Summary */}
      {selectedKernels.length > 0 && (
        <Card className="bg-green-900 border-green-700">
          <CardContent className="pt-6">
            <p className="text-green-200">
              <strong>{selectedKernels.length}</strong> kernel{selectedKernels.length !== 1 ? "s" : ""} selected
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
