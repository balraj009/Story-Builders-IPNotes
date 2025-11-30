"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Search, BookOpen, Eye, Lock, Star, Grid, List, ChevronDown } from "lucide-react"

interface PublishedAsset {
  id: string
  title: string
  description: string
  author: string
  type: "blog" | "note" | "research" | "report"
  views: number
  licenses: number
  rating: number
  ipId: string
  licenseFee: number
  commercialUse: boolean
  remixAllowed: boolean
  createdAt: string
  thumbnail?: string
}

const mockAssets: PublishedAsset[] = [
  {
    id: "1",
    title: "The Future of Web3 Development",
    description:
      "Comprehensive guide to building decentralized applications with smart contracts and blockchain technologies.",
    author: "Alex Chen",
    type: "blog",
    views: 2341,
    licenses: 12,
    rating: 4.8,
    ipId: "ip_xyz123",
    licenseFee: 49,
    commercialUse: true,
    remixAllowed: true,
    createdAt: "2024-01-15",
    thumbnail: "/web3-development.jpg",
  },
  {
    id: "2",
    title: "AI Integration Best Practices",
    description:
      "Learn the best practices for integrating AI models into production applications with real-world examples.",
    author: "Sarah Williams",
    type: "research",
    views: 1892,
    licenses: 8,
    rating: 4.9,
    ipId: "ip_abc789",
    licenseFee: 79,
    commercialUse: true,
    remixAllowed: false,
    createdAt: "2024-01-10",
    thumbnail: "/ai-integration.jpg",
  },
  {
    id: "3",
    title: "React Performance Optimization Guide",
    description:
      "Master React performance optimization techniques including code splitting, lazy loading, and memoization.",
    author: "James Developer",
    type: "note",
    views: 5234,
    licenses: 24,
    rating: 4.7,
    ipId: "ip_def456",
    licenseFee: 39,
    commercialUse: true,
    remixAllowed: true,
    createdAt: "2024-01-05",
    thumbnail: "/react-performance.jpg",
  },
  {
    id: "4",
    title: "Blockchain Security Analysis Report",
    description:
      "Detailed security analysis of popular blockchain protocols with vulnerability assessments and recommendations.",
    author: "Security Team",
    type: "report",
    views: 892,
    licenses: 5,
    rating: 4.6,
    ipId: "ip_ghi789",
    licenseFee: 149,
    commercialUse: false,
    remixAllowed: false,
    createdAt: "2023-12-28",
    thumbnail: "/blockchain-security.jpg",
  },
  {
    id: "5",
    title: "TypeScript Mastery: Advanced Patterns",
    description: "Advanced TypeScript patterns and techniques for building scalable, type-safe applications.",
    author: "Tyler Expert",
    type: "blog",
    views: 3456,
    licenses: 18,
    rating: 4.9,
    ipId: "ip_jkl012",
    licenseFee: 59,
    commercialUse: true,
    remixAllowed: true,
    createdAt: "2023-12-20",
    thumbnail: "/typescript-patterns.jpg",
  },
  {
    id: "6",
    title: "Machine Learning for Beginners",
    description: "A complete beginner-friendly introduction to machine learning concepts and practical implementation.",
    author: "Lisa ML",
    type: "note",
    views: 4128,
    licenses: 15,
    rating: 4.8,
    ipId: "ip_mno345",
    licenseFee: 45,
    commercialUse: true,
    remixAllowed: true,
    createdAt: "2023-12-15",
    thumbnail: "/machine-learning.jpg",
  },
]

const typeColors = {
  blog: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  note: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  research: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  report: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
}

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState("trending")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedAsset, setSelectedAsset] = useState<PublishedAsset | null>(null)

  // Filter and sort assets
  const filteredAssets = useMemo(() => {
    let result = mockAssets

    if (searchQuery) {
      result = result.filter(
        (asset) =>
          asset.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          asset.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          asset.author.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    if (selectedType) {
      result = result.filter((asset) => asset.type === selectedType)
    }

    // Sort
    if (sortBy === "trending") {
      result.sort((a, b) => b.views - a.views)
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating)
    } else if (sortBy === "newest") {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    }

    return result
  }, [searchQuery, selectedType, sortBy])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />

      {/* Hero Section */}
      <section className="border-b border-border/40 bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Explore Protected Content</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Browse and license IP assets from the community. All content is protected on Story Protocol blockchain.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-2xl mx-auto"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search blogs, notes, research..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 bg-card border-border/60 text-base"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters and Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
        >
          {/* Type Filters */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedType(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedType === null
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted hover:bg-muted/80 text-foreground"
              }`}
            >
              All
            </button>
            {["blog", "note", "research", "report"].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-colors ${
                  selectedType === type
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted hover:bg-muted/80 text-foreground"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Sort and View Controls */}
          <div className="flex gap-2">
            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-card border border-border/60 rounded-lg text-sm font-medium appearance-none cursor-pointer pr-8"
              >
                <option value="trending">Trending</option>
                <option value="rating">Top Rated</option>
                <option value="newest">Newest</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-muted-foreground" />
            </div>

            {/* View Mode Toggle */}
            <div className="flex gap-1 bg-muted p-1 rounded-lg">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded transition-colors ${
                  viewMode === "grid" ? "bg-card shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded transition-colors ${
                  viewMode === "list" ? "bg-card shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 text-sm text-muted-foreground">
          Found {filteredAssets.length} asset{filteredAssets.length !== 1 ? "s" : ""}
        </motion.div>

        {/* Assets Grid/List */}
        {filteredAssets.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className={viewMode === "grid" ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}
          >
            {filteredAssets.map((asset) => (
              <motion.div
                key={asset.id}
                variants={itemVariants}
                className={`group cursor-pointer transition-all duration-300 ${
                  viewMode === "grid" ? "" : "flex gap-4"
                }`}
                onClick={() => setSelectedAsset(asset)}
              >
                <div
                  className={`bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 transition-all ${
                    viewMode === "grid" ? "" : "flex gap-4 p-4 flex-1"
                  }`}
                >
                  {/* Thumbnail */}
                  {viewMode === "grid" && (
                    <div className="relative h-48 bg-gradient-to-br from-primary/10 to-secondary/10 overflow-hidden">
                      <img
                        src={asset.thumbnail || "/placeholder.svg"}
                        alt={asset.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  )}

                  {/* Content */}
                  <div className={viewMode === "grid" ? "p-5" : "flex-1"}>
                    {/* Type Badge */}
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium capitalize ${typeColors[asset.type]}`}
                      >
                        {asset.type}
                      </span>
                      {asset.commercialUse && (
                        <span className="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Commercial
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {asset.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{asset.description}</p>

                    {/* Author */}
                    <p className="text-xs text-muted-foreground mb-3">
                      By <span className="font-medium">{asset.author}</span>
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Eye className="w-3 h-3" />
                        <span>{asset.views.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Lock className="w-3 h-3" />
                        <span>{asset.licenses} licenses</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{asset.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    {/* License Fee */}
                    <div className="flex items-center justify-between pt-3 border-t border-border/40">
                      <span className="text-sm font-semibold">License: ${asset.licenseFee}</span>
                      <Link href={`/content/${asset.id}`}>
                        <Button size="sm" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                          View & License
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16 bg-card border border-border/60 rounded-xl"
          >
            <BookOpen className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-lg font-medium mb-2">No assets found</p>
            <p className="text-muted-foreground mb-6">Try adjusting your filters or search query</p>
            <Button
              onClick={() => {
                setSearchQuery("")
                setSelectedType(null)
              }}
              variant="outline"
            >
              Clear Filters
            </Button>
          </motion.div>
        )}
      </main>

      {/* Asset Detail Modal - Simple version for demo */}
      {selectedAsset && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedAsset(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-card rounded-xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-medium capitalize mb-3 ${typeColors[selectedAsset.type]}`}
                >
                  {selectedAsset.type}
                </span>
                <h2 className="text-2xl font-bold">{selectedAsset.title}</h2>
                <p className="text-muted-foreground mt-1">By {selectedAsset.author}</p>
              </div>
              <button
                onClick={() => setSelectedAsset(null)}
                className="text-muted-foreground hover:text-foreground transition text-2xl leading-none"
              >
                ×
              </button>
            </div>
            <p className="text-foreground mb-6">{selectedAsset.description}</p>
            <div className="flex gap-4">
              <Link href={`/content/${selectedAsset.id}`} className="flex-1">
                <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 h-12">
                  View Content & Purchase License
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
