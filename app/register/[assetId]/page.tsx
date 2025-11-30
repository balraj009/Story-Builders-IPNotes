"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useRouter, useParams } from "next/navigation"
import { Shield, Lock, Zap, Loader2, CheckCircle2, AlertCircle, Copy, ArrowRight, FileText } from "lucide-react"
import { storyProtocol, generateContentHash, type LicenseTerms } from "@/lib/story-protocol"

export default function RegisterPage() {
  const router = useRouter()
  const params = useParams()
  const assetId = params.assetId as string

  const [user, setUser] = useState<any>(null)
  const [asset, setAsset] = useState<any>(null)
  const [step, setStep] = useState<"license" | "register" | "success">("license")
  const [isRegistering, setIsRegistering] = useState(false)
  const [registeredIP, setRegisteredIP] = useState<any>(null)
  const [error, setError] = useState("")

  // License settings
  const [licenseTerms, setLicenseTerms] = useState<LicenseTerms>({
    commercialUse: true,
    remixAllowed: false,
    royaltyPercentage: 10,
    licensingFee: 50,
  })

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))

    // Load asset from mock storage
    const assets = JSON.parse(localStorage.getItem("ipAssets") || "[]")
    const found = assets.find((a: any) => a.id === assetId)
    if (!found) {
      router.push("/create")
      return
    }
    setAsset(found)
  }, [router, assetId])

  const handleRegisterIP = async () => {
    if (!asset || !user) return

    setIsRegistering(true)
    setError("")

    try {
      // Generate content hash
      const contentHash = generateContentHash(asset.content)

      // Register on Story Protocol
      const registered = await storyProtocol.registerIP(
        {
          ipName: asset.title,
          description: asset.description || `${asset.type} by ${user.name}`,
          contentHash,
          metadataLink: `ipfs://ipnotes/${assetId}`, // Mock IPFS link
          creator: user.email,
        },
        licenseTerms,
      )

      setRegisteredIP(registered)
      setStep("success")
    } catch (err) {
      setError("Failed to register IP. Please try again.")
    } finally {
      setIsRegistering(false)
    }
  }

  if (!user || !asset) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <div className="border-b border-border/40 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/create" className="text-sm text-primary hover:underline mb-2 inline-block">
            ← Back
          </Link>
          <h1 className="text-2xl font-bold">Register IP Asset</h1>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {step === "license" ? (
          // License Configuration Step
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            {/* Asset Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card border border-border/60 rounded-xl p-6 space-y-4"
            >
              <h2 className="text-xl font-bold">Asset Summary</h2>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Title</p>
                  <p className="font-medium">{asset.title}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Type</p>
                  <p className="font-medium capitalize">{asset.type}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Creator</p>
                  <p className="font-medium">{user.name}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Description</p>
                  <p className="font-medium truncate">{asset.description || "N/A"}</p>
                </div>
              </div>
            </motion.div>

            {/* License Settings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Lock className="w-5 h-5 text-primary" />
                  License Terms
                </h2>
                <p className="text-sm text-muted-foreground">Define who can use your content and how</p>
              </div>

              {/* Commercial Use */}
              <div className="bg-card border border-border/60 rounded-lg p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="font-semibold flex items-center gap-2">
                      <Zap className="w-4 h-4 text-primary" />
                      Commercial Use Allowed
                    </p>
                    <p className="text-sm text-muted-foreground">Permit others to use your content commercially</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={licenseTerms.commercialUse}
                    onChange={(e) => setLicenseTerms({ ...licenseTerms, commercialUse: e.target.checked })}
                    className="w-6 h-6 accent-primary"
                  />
                </div>
              </div>

              {/* Remix Allowed */}
              <div className="bg-card border border-border/60 rounded-lg p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="font-semibold flex items-center gap-2">
                      <Zap className="w-4 h-4 text-primary" />
                      Remix & Modifications Allowed
                    </p>
                    <p className="text-sm text-muted-foreground">Allow others to modify and build upon your content</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={licenseTerms.remixAllowed}
                    onChange={(e) => setLicenseTerms({ ...licenseTerms, remixAllowed: e.target.checked })}
                    className="w-6 h-6 accent-primary"
                  />
                </div>
              </div>

              {/* Licensing Fee */}
              <div className="bg-card border border-border/60 rounded-lg p-6 space-y-4">
                <Label htmlFor="fee" className="font-semibold">
                  Licensing Fee (USD)
                </Label>
                <Input
                  id="fee"
                  type="number"
                  min="0"
                  step="1"
                  value={licenseTerms.licensingFee}
                  onChange={(e) =>
                    setLicenseTerms({ ...licenseTerms, licensingFee: Number.parseFloat(e.target.value) })
                  }
                  className="bg-input border-border/60 h-11 text-base"
                />
                <p className="text-xs text-muted-foreground">Licensees will pay this amount to use your content</p>
              </div>

              {/* Royalty Percentage */}
              <div className="bg-card border border-border/60 rounded-lg p-6 space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <Label htmlFor="royalty" className="font-semibold">
                    Royalty Percentage (%)
                  </Label>
                  <span className="text-lg font-bold text-primary">{licenseTerms.royaltyPercentage}%</span>
                </div>
                <input
                  id="royalty"
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={licenseTerms.royaltyPercentage}
                  onChange={(e) =>
                    setLicenseTerms({ ...licenseTerms, royaltyPercentage: Number.parseInt(e.target.value) })
                  }
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <p className="text-xs text-muted-foreground">
                  Earn {licenseTerms.royaltyPercentage}% from each ${licenseTerms.licensingFee} license (
                  {Math.round((licenseTerms.licensingFee * licenseTerms.royaltyPercentage) / 100)} USD per license)
                </p>
              </div>
            </motion.div>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive"
                >
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Actions */}
            <div className="flex gap-4 pt-4">
              <Link href="/create" className="flex-1">
                <Button variant="outline" className="w-full h-12 bg-transparent">
                  Cancel
                </Button>
              </Link>
              <Button
                onClick={handleRegisterIP}
                disabled={isRegistering}
                className="flex-1 h-12 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-primary-foreground font-medium"
              >
                {isRegistering ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Registering...
                  </>
                ) : (
                  <>
                    <Shield className="w-4 h-4 mr-2" />
                    Register on Story Protocol
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        ) : (
          // Success Step
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8">
            {/* Success Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center space-y-6"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="inline-block p-4 bg-green-100 rounded-full dark:bg-green-900/30"
              >
                <CheckCircle2 className="w-12 h-12 text-green-600 dark:text-green-400" />
              </motion.div>
              <div>
                <h2 className="text-3xl font-bold mb-2">IP Asset Registered!</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Your content is now protected on Story Protocol blockchain. You can start earning royalties when
                  others purchase licenses.
                </p>
              </div>
            </motion.div>

            {/* IP Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-card border border-border/60 rounded-xl p-8 space-y-6"
            >
              <h3 className="text-lg font-bold flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                IP Registration Details
              </h3>

              {registeredIP && (
                <div className="space-y-4">
                  {/* IP ID */}
                  <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">IP ID</p>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 font-mono text-sm break-all">{registeredIP.ipId}</code>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(registeredIP.ipId)
                        }}
                        className="p-2 hover:bg-muted rounded-lg transition"
                      >
                        <Copy className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                  </div>

                  {/* Status */}
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Status</p>
                      <p className="font-medium capitalize">
                        <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200 text-xs font-medium">
                          {registeredIP.status}
                        </span>
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Registered At</p>
                      <p className="font-medium">{new Date(registeredIP.registeredAt).toLocaleDateString()}</p>
                    </div>
                  </div>

                  {/* License Terms Summary */}
                  <div className="border-t border-border/40 pt-4 space-y-3">
                    <p className="font-semibold text-sm">License Terms</p>
                    <div className="grid md:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span>Commercial Use: {licenseTerms.commercialUse ? "Allowed" : "Not Allowed"}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span>Remix: {licenseTerms.remixAllowed ? "Allowed" : "Not Allowed"}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span>License Fee: ${licenseTerms.licensingFee}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span>Royalty: {licenseTerms.royaltyPercentage}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Next Steps */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-primary/5 border border-primary/20 rounded-xl p-6 space-y-4"
            >
              <h3 className="font-bold">What's Next?</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                    1
                  </div>
                  <span>Share your IP asset with the community</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                    2
                  </div>
                  <span>Track views and engagement on your dashboard</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                    3
                  </div>
                  <span>Earn royalties when creators purchase licenses</span>
                </li>
              </ul>
            </motion.div>

            {/* Actions */}
            <div className="flex gap-4 pt-4">
              <Link href="/explore" className="flex-1">
                <Button variant="outline" className="w-full h-12 bg-transparent">
                  Browse Community
                </Button>
              </Link>
              <Link href="/dashboard" className="flex-1">
                <Button className="w-full h-12 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-primary-foreground font-medium">
                  Go to Dashboard
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  )
}
