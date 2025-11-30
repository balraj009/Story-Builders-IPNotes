"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { TrendingUp, DollarSign, FileText, Download, ArrowUpRight } from "lucide-react"
import { licensingManager } from "@/lib/licensing"

interface EarningsRecord {
  id: string
  assetTitle: string
  licenseFee: number
  royaltyPercentage: number
  amount: number
  date: string
  buyerEmail: string
  status: "completed" | "pending" | "failed"
}

export default function EarningsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [stats, setStats] = useState<any>(null)
  const [earnings, setEarnings] = useState<EarningsRecord[]>([])
  const [selectedPeriod, setSelectedPeriod] = useState("all")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    const parsed = JSON.parse(userData)
    setUser(parsed)

    // Load stats
    const loadStats = async () => {
      const stats = await licensingManager.getRoyaltyStats(parsed.id)
      setStats(stats)
    }

    loadStats()

    // Mock earnings data
    setEarnings([
      {
        id: "1",
        assetTitle: "The Future of Web3 Development",
        licenseFee: 49,
        royaltyPercentage: 10,
        amount: 4.9,
        date: "2024-01-20",
        buyerEmail: "buyer@example.com",
        status: "completed",
      },
      {
        id: "2",
        assetTitle: "AI Integration Best Practices",
        licenseFee: 79,
        royaltyPercentage: 10,
        amount: 7.9,
        date: "2024-01-18",
        buyerEmail: "another@example.com",
        status: "completed",
      },
      {
        id: "3",
        assetTitle: "React Performance Optimization Guide",
        licenseFee: 39,
        royaltyPercentage: 10,
        amount: 3.9,
        date: "2024-01-15",
        buyerEmail: "user@example.com",
        status: "completed",
      },
      {
        id: "4",
        assetTitle: "TypeScript Mastery: Advanced Patterns",
        licenseFee: 59,
        royaltyPercentage: 10,
        amount: 5.9,
        date: "2024-01-12",
        buyerEmail: "dev@example.com",
        status: "completed",
      },
      {
        id: "5",
        assetTitle: "Machine Learning for Beginners",
        licenseFee: 45,
        royaltyPercentage: 10,
        amount: 4.5,
        date: "2024-01-10",
        buyerEmail: "student@example.com",
        status: "completed",
      },
    ])

    setIsLoading(false)
  }, [router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        </div>
      </div>
    )
  }

  const totalEarnings = earnings.reduce((sum, e) => sum + e.amount, 0)
  const completedCount = earnings.filter((e) => e.status === "completed").length
  const pendingAmount = earnings.filter((e) => e.status === "pending").reduce((sum, e) => sum + e.amount, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <div className="border-b border-border/40 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/dashboard" className="text-sm text-primary hover:underline mb-2 inline-block">
            ← Back to Dashboard
          </Link>
          <h1 className="text-2xl font-bold">Earnings & Royalties</h1>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {/* Total Earnings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border/60 rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-muted-foreground">Total Earnings</p>
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-4xl font-bold">${totalEarnings.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground mt-2">From {completedCount} licenses</p>
          </motion.div>

          {/* Pending Amount */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card border border-border/60 rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-muted-foreground">Pending</p>
              <TrendingUp className="w-5 h-5 text-yellow-600" />
            </div>
            <p className="text-4xl font-bold">${pendingAmount.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground mt-2">Awaiting settlement</p>
          </motion.div>

          {/* Average License Value */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-border/60 rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-muted-foreground">Avg. License</p>
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <p className="text-4xl font-bold">
              ${completedCount > 0 ? (totalEarnings / completedCount).toFixed(2) : "0.00"}
            </p>
            <p className="text-xs text-muted-foreground mt-2">Per license</p>
          </motion.div>

          {/* Licensing Rate */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card border border-border/60 rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-muted-foreground">Licensing Rate</p>
              <ArrowUpRight className="w-5 h-5 text-primary" />
            </div>
            <p className="text-4xl font-bold">85%</p>
            <p className="text-xs text-muted-foreground mt-2">Community average</p>
          </motion.div>
        </motion.div>

        {/* Earnings Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Recent Transactions</h2>
            <div className="flex gap-2">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-4 py-2 bg-card border border-border/60 rounded-lg text-sm appearance-none cursor-pointer pr-8 relative"
              >
                <option value="all">All Time</option>
                <option value="month">This Month</option>
                <option value="week">This Week</option>
              </select>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
            </div>
          </div>

          {/* Table */}
          <div className="bg-card border border-border/60 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50 border-b border-border/60">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Asset Title</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">License Fee</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Royalty %</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Your Earnings</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {earnings.map((record, i) => (
                    <motion.tr
                      key={record.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="border-b border-border/40 hover:bg-muted/30 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <p className="font-medium">{record.assetTitle}</p>
                        <p className="text-xs text-muted-foreground">{record.buyerEmail}</p>
                      </td>
                      <td className="px-6 py-4 text-sm">${record.licenseFee.toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm font-medium">{record.royaltyPercentage}%</td>
                      <td className="px-6 py-4 text-sm font-bold text-green-600">+${record.amount.toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {new Date(record.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                            record.status === "completed"
                              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                              : record.status === "pending"
                                ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                                : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                          }`}
                        >
                          {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Payout Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-primary/5 border border-primary/20 rounded-xl p-6 space-y-4"
          >
            <h3 className="font-bold flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-primary" />
              Payout Settings
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Payout Method</p>
                <p className="font-medium">Direct Bank Transfer</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Account Status</p>
                <p className="font-medium">Verified</p>
              </div>
            </div>
            <Button variant="outline">Update Payout Settings</Button>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}
