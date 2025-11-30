"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus, Eye, TrendingUp, Shield, MoreVertical, ArrowUpRight, FileText } from "lucide-react"
import { useRouter } from "next/navigation"

interface IPAsset {
  id: string
  title: string
  type: "blog" | "note" | "research" | "report"
  views: number
  licenses: number
  royalties: number
  registeredDate: string
  status: "active" | "pending" | "protected"
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [ipAssets, setIpAssets] = useState<IPAsset[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))

    // Mock IP assets
    setIpAssets([
      {
        id: "1",
        title: "The Future of Web3 Development",
        type: "blog",
        views: 1234,
        licenses: 5,
        royalties: 250,
        registeredDate: "2024-01-15",
        status: "active",
      },
      {
        id: "2",
        title: "AI Integration Best Practices",
        type: "research",
        views: 892,
        licenses: 3,
        royalties: 180,
        registeredDate: "2024-01-10",
        status: "active",
      },
      {
        id: "3",
        title: "React Performance Guide",
        type: "note",
        views: 456,
        licenses: 1,
        royalties: 50,
        registeredDate: "2024-01-05",
        status: "protected",
      },
    ])
    setIsLoading(false)
  }, [router])

  const stats = [
    {
      label: "Total IP Assets",
      value: ipAssets.length,
      icon: <Shield className="w-5 h-5" />,
      color: "text-primary",
    },
    {
      label: "Total Views",
      value: ipAssets.reduce((sum, asset) => sum + asset.views, 0),
      icon: <Eye className="w-5 h-5" />,
      color: "text-secondary",
    },
    {
      label: "Licenses Sold",
      value: ipAssets.reduce((sum, asset) => sum + asset.licenses, 0),
      icon: <ArrowUpRight className="w-5 h-5" />,
      color: "text-accent",
    },
    {
      label: "Total Royalties",
      value: `$${ipAssets.reduce((sum, asset) => sum + asset.royalties, 0)}`,
      icon: <TrendingUp className="w-5 h-5" />,
      color: "text-green-500",
    },
  ]

  const typeColors = {
    blog: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    note: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    research: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
    report: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
          <p className="mt-4 text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <div className="border-b border-border/40 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Creator Dashboard</h1>
            <p className="text-sm text-muted-foreground">Welcome, {user?.name}</p>
          </div>
          <div className="flex gap-3">
            <Link href="/explore">
              <Button variant="outline">Browse Community</Button>
            </Link>
            <Link href="/create">
              <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                <Plus className="w-4 h-4 mr-2" />
                Create New Asset
              </Button>
            </Link>
          </div>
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
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border/60 rounded-xl p-6 hover:border-primary/40 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <div className={stat.color}>{stat.icon}</div>
              </div>
              <p className="text-3xl font-bold">{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* IP Assets Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Your IP Assets</h2>
            <Link href="/create">
              <Button size="sm" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                <Plus className="w-4 h-4 mr-2" />
                New Asset
              </Button>
            </Link>
          </div>

          {/* Assets Table */}
          <div className="bg-card border border-border/60 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50 border-b border-border/60">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Title</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Type</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Views</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Licenses</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Royalties</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Date</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {ipAssets.map((asset, i) => (
                    <motion.tr
                      key={asset.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="border-b border-border/40 hover:bg-muted/30 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <Link href={`/assets/${asset.id}`} className="font-medium hover:text-primary transition">
                          {asset.title}
                        </Link>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium capitalize ${typeColors[asset.type]}`}
                        >
                          {asset.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">{asset.views.toLocaleString()}</td>
                      <td className="px-6 py-4 text-sm font-medium">{asset.licenses}</td>
                      <td className="px-6 py-4 text-sm font-medium text-green-600 dark:text-green-400">
                        ${asset.royalties}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium capitalize ${
                            asset.status === "active"
                              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                              : asset.status === "protected"
                                ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                          }`}
                        >
                          {asset.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {new Date(asset.registeredDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Empty State */}
          {ipAssets.length === 0 && (
            <div className="text-center py-12 bg-card border border-border/60 rounded-xl">
              <FileText className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-lg font-medium mb-2">No IP Assets Yet</p>
              <p className="text-muted-foreground mb-6">Create your first IP asset to get started</p>
              <Link href="/create">
                <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                  <Plus className="w-4 h-4 mr-2" />
                  Create First Asset
                </Button>
              </Link>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  )
}
