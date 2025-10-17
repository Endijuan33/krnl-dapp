"use client"

import { useEffect, useMemo, useState } from "react"
import { createPublicClient, createWalletClient, encodeFunctionData, http, keccak256, parseAbi, toHex } from "viem"
import { sepolia } from "viem/chains"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Info } from "lucide-react"

type Hex = `0x${string}`

const CONTRACT_ADDRESS = (process.env.NEXT_PUBLIC_DELEGATED_CONTRACT_ADDRESS || "0x") as Hex

// ABI (parseAbi is concise and type-safe enough for our use)
const ABI = parseAbi([
  "function grantDelegation((address delegate,address authority,bytes32 rights,uint48 expiration) delegation, bytes signature)",
  "function revokeDelegation(address delegate)",
  "function executeDelegatedCall(address authority,address target,bytes data,uint256 value) returns (bytes)",
  "function domainSeparator() view returns (bytes32)",
  "function delegations(address delegate,address authority) view returns (address,address,bytes32,uint48)",
])

// Helpers
function orBytes32(a: Hex, b: Hex): Hex {
  // bitwise OR two bytes32 values using BigInt
  const res = (BigInt(a) | BigInt(b)) as bigint
  return ("0x" + res.toString(16).padStart(64, "0")) as Hex
}

function rightToHash(right: string): Hex {
  // solidity: keccak256(abi.encodePacked(right))
  return keccak256(toHex(right, { size: undefined }))
}

function combineRights(rights: string[]): Hex {
  return rights.reduce<Hex>((acc, r) => orBytes32(acc, rightToHash(r)), ("0x" + "00".repeat(32)) as Hex)
}

export default function DelegationPage() {
  const [hasProvider, setHasProvider] = useState(false)
  const [account, setAccount] = useState<Hex | null>(null)
  const [chainId, setChainId] = useState<number>(sepolia.id)
  const [domainSep, setDomainSep] = useState<Hex | null>(null)
  const [txHash, setTxHash] = useState<Hex | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  // Grant form state
  const [delegate, setDelegate] = useState<string>("")
  const [authority, setAuthority] = useState<string>("")
  const [rightsInput, setRightsInput] = useState<string>("CALL")
  const [expirationMins, setExpirationMins] = useState<number>(60)

  // Revoke form
  const [revokeDelegate, setRevokeDelegate] = useState<string>("")

  const publicClient = useMemo(() => {
    return createPublicClient({
      chain: sepolia,
      transport: http(),
    })
  }, [])

  const walletClient = useMemo(() => {
    if (typeof window === "undefined" || !(window as any).ethereum) return null
    return createWalletClient({
      chain: sepolia,
      transport: http((window as any).ethereum),
    })
  }, [])

  useEffect(() => {
    const init = async () => {
      try {
        setHasProvider(!!(window as any).ethereum)
        if (!walletClient) return
        // request accounts
        const accs = await (window as any).ethereum.request({ method: "eth_requestAccounts" })
        if (accs && accs.length) {
          setAccount(accs[0] as Hex)
          setAuthority((accs[0] as string) || "")
        }
        const cidHex = await (window as any).ethereum.request({ method: "eth_chainId" })
        const cid = Number.parseInt(cidHex, 16)
        setChainId(cid || sepolia.id)

        // read domain separator
        const ds = await publicClient.readContract({
          address: CONTRACT_ADDRESS,
          abi: ABI,
          functionName: "domainSeparator",
        })
        setDomainSep(ds as Hex)
      } catch (e: any) {
        setError(e?.message || "Failed to initialize wallet/client")
      }
    }
    init()
  }, [publicClient, walletClient])

  const signAndGrant = async () => {
    setError(null)
    setTxHash(null)
    try {
      if (!walletClient) throw new Error("No wallet provider detected")
      if (!account) throw new Error("No account connected")
      if (!CONTRACT_ADDRESS || CONTRACT_ADDRESS === "0x")
        throw new Error("Missing NEXT_PUBLIC_DELEGATED_CONTRACT_ADDRESS")

      const expiration = BigInt(Math.floor(Date.now() / 1000) + expirationMins * 60) // uint48
      const rights = combineRights(
        rightsInput
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      )

      const delegation = {
        delegate: delegate as Hex,
        authority: authority as Hex,
        rights: rights,
        expiration,
      }

      const types = {
        Delegation: [
          { name: "delegate", type: "address" },
          { name: "authority", type: "address" },
          { name: "rights", type: "bytes32" },
          { name: "expiration", type: "uint48" },
        ],
      } as const

      const domain = {
        name: "KRNLDelegatedAccount",
        version: "1",
        chainId,
        verifyingContract: CONTRACT_ADDRESS,
      }

      setLoading(true)

      // sign typed data
      const signature = await (window as any).ethereum.request({
        method: "eth_signTypedData_v4",
        params: [
          account,
          JSON.stringify({
            types: { EIP712Domain: [], ...types },
            primaryType: "Delegation",
            domain,
            message: delegation,
          }),
        ],
      })

      // encode grantDelegation call
      const data = encodeFunctionData({
        abi: ABI,
        functionName: "grantDelegation",
        args: [delegation, signature],
      })

      const hash = await (window as any).ethereum.request({
        method: "eth_sendTransaction",
        params: [
          {
            from: account,
            to: CONTRACT_ADDRESS,
            data,
            value: "0x0",
          },
        ],
      })

      setTxHash(hash as Hex)
    } catch (e: any) {
      setError(e?.message || "Failed to sign & submit grant")
    } finally {
      setLoading(false)
    }
  }

  const revoke = async () => {
    setError(null)
    setTxHash(null)
    try {
      if (!walletClient) throw new Error("No wallet provider detected")
      if (!account) throw new Error("No account connected")
      if (!CONTRACT_ADDRESS || CONTRACT_ADDRESS === "0x")
        throw new Error("Missing NEXT_PUBLIC_DELEGATED_CONTRACT_ADDRESS")

      const data = encodeFunctionData({
        abi: ABI,
        functionName: "revokeDelegation",
        args: [revokeDelegate as Hex],
      })

      setLoading(true)
      const hash = await (window as any).ethereum.request({
        method: "eth_sendTransaction",
        params: [
          {
            from: account,
            to: CONTRACT_ADDRESS,
            data,
            value: "0x0",
          },
        ],
      })

      setTxHash(hash as Hex)
    } catch (e: any) {
      setError(e?.message || "Failed to submit revoke")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen px-4 py-8 md:py-12 bg-background text-foreground">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-bold text-pretty">KRNL Delegation</h1>
          <Badge variant="secondary" className="font-mono">
            {hasProvider ? "Wallet detected" : "No wallet"}
          </Badge>
        </div>

        {!hasProvider && (
          <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>Wallet required</AlertTitle>
            <AlertDescription>
              Please install a browser wallet (e.g., MetaMask/Privy) and refresh. This page uses EIP-712 signing and
              transactions.
            </AlertDescription>
          </Alert>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Contract</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <div className="text-muted-foreground">Address</div>
                <div className="font-mono break-all">{CONTRACT_ADDRESS}</div>
              </div>
              <div>
                <div className="text-muted-foreground">Chain</div>
                <div>Sepolia (ID: {chainId})</div>
              </div>
            </div>
            <Separator />
            <div>
              <div className="text-muted-foreground mb-1">Domain Separator</div>
              <div className="font-mono break-all">{domainSep || "—"}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Grant Delegation (EIP-712)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="delegate">Delegate (address)</Label>
                <Input
                  id="delegate"
                  placeholder="0x..."
                  value={delegate}
                  onChange={(e) => setDelegate(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="authority">Authority (your address)</Label>
                <Input
                  id="authority"
                  placeholder="0x..."
                  value={authority}
                  onChange={(e) => setAuthority(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="rights">Rights (comma separated)</Label>
                <Input
                  id="rights"
                  placeholder="e.g. CALL,TRANSFER"
                  value={rightsInput}
                  onChange={(e) => setRightsInput(e.target.value)}
                />
                <div className="text-xs text-muted-foreground">
                  Rights are combined as OR of keccak256(abi.encodePacked(right)). Example: CALL
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="expiration">Expiration (minutes from now)</Label>
                <Input
                  id="expiration"
                  type="number"
                  min={1}
                  value={expirationMins}
                  onChange={(e) => setExpirationMins(Number.parseInt(e.target.value || "0", 10))}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={signAndGrant}
                disabled={loading || !hasProvider}
              >
                {loading ? "Submitting..." : "Sign & Grant"}
              </Button>
              <Badge
                variant="outline"
                onClick={() => setRightsInput((v) => (v.includes("CALL") ? v : v ? v + ",CALL" : "CALL"))}
                className="cursor-pointer"
              >
                + CALL
              </Badge>
            </div>

            {txHash && (
              <div className="text-sm">
                <span className="text-muted-foreground">Tx Hash: </span>
                <span className="font-mono break-all">{txHash}</span>
              </div>
            )}
            {error && <div className="text-sm text-destructive">{error}</div>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Revoke Delegation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="revokeDelegate">Delegate (address)</Label>
                <Input
                  id="revokeDelegate"
                  placeholder="0x..."
                  value={revokeDelegate}
                  onChange={(e) => setRevokeDelegate(e.target.value)}
                />
              </div>
            </div>
            <Button variant="destructive" onClick={revoke} disabled={loading || !hasProvider}>
              {loading ? "Submitting..." : "Revoke"}
            </Button>

            {txHash && (
              <div className="text-sm">
                <span className="text-muted-foreground">Tx Hash: </span>
                <span className="font-mono break-all">{txHash}</span>
              </div>
            )}
            {error && <div className="text-sm text-destructive">{error}</div>}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
