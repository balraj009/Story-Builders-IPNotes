"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { Eye, Lock, Star, Check, Loader2, Copy } from "lucide-react"

export default function ContentPage() {
  const params = useParams()
  const router = useRouter()
  const contentId = params.contentId as string
  const [isPurchasing, setIsPurchasing] = useState(false)
  const [isPurchased, setIsPurchased] = useState(false)
  const [licenseId, setLicenseId] = useState<string | null>(null)

  // Mock content data
  const content = {
    id: contentId,
    title: "The Future of Web3 Development",
    author: "Alex Chen",
    description:
      "Comprehensive guide to building decentralized applications with smart contracts and blockchain technologies.",
    content: `# The Future of Web3 Development

## Introduction
Web3 represents a fundamental shift in how we build and interact with applications on the internet. This comprehensive guide explores the key technologies, patterns, and best practices for building decentralized applications.

## Part 1: Understanding Web3 Fundamentals

### 1.1 Blockchain Technology
Blockchain is the foundational technology behind Web3. It provides:
- Decentralized consensus mechanisms
- Immutable transaction records
- Transparent and auditable systems
- Enhanced security through cryptography

### 1.2 Smart Contracts
Smart contracts are self-executing code that runs on the blockchain:
\`\`\`solidity
pragma solidity ^0.8.0;

contract SimpleStorage {
    uint storedData;
    
    function set(uint x) public {
        storedData = x;
    }
    
    function get() public view returns (uint) {
        return storedData;
    }
}
\`\`\`

## Part 2: Building DApps

### 2.1 Frontend Architecture
Modern DApps use:
- React/Next.js for UI
- Web3.js or Ethers.js for blockchain interaction
- IPFS for decentralized storage
- Wallet integrations (MetaMask, WalletConnect)

### 2.2 Backend Considerations
- Decentralized databases (Arweave, The Graph)
- Oracle services for external data
- Layer 2 scaling solutions
- Cross-chain communication

## Conclusion
The future of Web3 lies in making blockchain technology more accessible, scalable, and user-friendly while maintaining the core principles of decentralization and ownership.`,
    views: 2341,
    licenses: 12,
    rating: 4.8,
    licenseFee: 49,
    commercialUse: true,
    remixAllowed: true,
    ipId: "ip_xyz123",
    createdAt: "2024-01-15",
  }

  const handlePurchaseLicense = async () => {
    setIsPurchasing(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      const mockLicenseId = `lic_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`
      setLicenseId(mockLicenseId)
      setIsPurchased(true)
    } catch (error) {
      alert("Failed to purchase license")
    } finally {
      setIsPurchasing(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <div className="border-b border-border/40 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/explore" className="text-sm text-primary hover:underline mb-2 inline-block">
            ← Back to Explore
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
          {/* Title Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 capitalize">
                Blog
              </span>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                Commercial Allowed
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">{content.title}</h1>
            <div className="flex items-center justify-between text-muted-foreground">
              <div>
                <p className="text-sm">
                  By <span className="font-semibold text-foreground">{content.author}</span>
                </p>
                <p className="text-xs">Published {new Date(content.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  <span>{content.views.toLocaleString()} views</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{content.rating}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Preview */}
              <div className="bg-card border border-border/60 rounded-xl p-8 prose prose-sm dark:prose-invert max-w-none">
                <div
                  dangerouslySetInnerHTML={{
                    __html: content.content
                      .split("\n")
                      .map((line) => {
                        if (line.startsWith("# "))
                          return `<h1 class="text-2xl font-bold mt-6 mb-3">${line.slice(2)}</h1>`
                        if (line.startsWith("## "))
                          return `<h2 class="text-xl font-bold mt-5 mb-2">${line.slice(3)}</h2>`
                        if (line.startsWith("### "))
                          return `<h3 class="text-lg font-semibold mt-4 mb-2">${line.slice(4)}</h3>`
                        if (line.startsWith("- ")) return `<li class="ml-4">${line.slice(2)}</li>`
                        if (line.startsWith("```"))
                          return '<pre class="bg-muted p-4 rounded mb-4 overflow-x-auto"><code>'
                        if (line === "```") return "</code></pre>"
                        if (line.trim() === "") return '<p class="mb-4">&nbsp;</p>'
                        return `<p class="mb-3">${line}</p>`
                      })
                      .join(""),
                  }}
                />
              </div>

              {/* IP Registration Info */}
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 space-y-3">
                <h3 className="font-bold flex items-center gap-2">
                  <Lock className="w-5 h-5 text-primary" />
                  Protected by Story Protocol
                </h3>
                <p className="text-sm text-muted-foreground">
                  This content is registered as an IP asset on the Story Protocol blockchain, ensuring creator rights
                  and licensing protection.
                </p>
                <div className="flex items-center gap-2 text-xs font-mono bg-background px-3 py-2 rounded-lg break-all">
                  <span className="text-muted-foreground">IP ID:</span>
                  <span className="font-semibold">{content.ipId}</span>
                  <button
                    onClick={() => navigator.clipboard.writeText(content.ipId)}
                    className="text-primary hover:text-primary/80 transition"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Sidebar - License Purchase */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="sticky top-24 space-y-6"
              >
                {/* License Card */}
                <div className="bg-card border border-border/60 rounded-xl p-6 space-y-6">
                  {!isPurchased ? (
                    <>
                      <div>
                        <h3 className="text-sm text-muted-foreground mb-2">License Fee</h3>
                        <p className="text-4xl font-bold">${content.licenseFee}</p>
                      </div>

                      {/* License Details */}
                      <div className="space-y-3 py-4 border-y border-border/40">
                        <div className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-green-600" />
                          <span>Commercial Use</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-green-600" />
                          <span>Remix & Modifications</span>
                        </div>
                      </div>

                      {/* Purchase Button */}
                      <Button
                        onClick={handlePurchaseLicense}
                        disabled={isPurchasing}
                        className="w-full h-11 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-primary-foreground font-medium"
                      >
                        {isPurchasing ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            <Lock className="w-4 h-4 mr-2" />
                            Purchase License
                          </>
                        )}
                      </Button>

                      <p className="text-xs text-muted-foreground text-center">
                        Secure NFT-backed license on blockchain
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="text-center py-4 space-y-3">
                        <div className="inline-block p-3 bg-green-100 rounded-full dark:bg-green-900/30">
                          <Check className="w-6 h-6 text-green-600 dark:text-green-400" />
                        </div>
                        <h3 className="font-bold">License Purchased!</h3>
                        <p className="text-sm text-muted-foreground">You now have unlimited access to this content</p>
                      </div>

                      {/* License Details */}
                      <div className="bg-muted/50 rounded-lg p-3 space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">License ID:</span>
                          <span className="font-mono font-semibold truncate">{licenseId}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Amount Paid:</span>
                          <span className="font-semibold">${content.licenseFee}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Valid Until:</span>
                          <span className="font-semibold">Perpetual</span>
                        </div>
                      </div>

                      <Button
                        variant="outline"
                        className="w-full bg-transparent"
                        onClick={() => router.push("/dashboard")}
                      >
                        Go to Dashboard
                      </Button>
                    </>
                  )}
                </div>

                {/* Creator Info */}
                <div className="bg-muted/30 rounded-xl p-4 space-y-3">
                  <h4 className="font-semibold text-sm">About the Creator</h4>
                  <p className="text-sm text-muted-foreground">
                    {content.author} has published {content.licenses} licensed assets with a {content.rating} rating.
                  </p>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    View All Assets
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
