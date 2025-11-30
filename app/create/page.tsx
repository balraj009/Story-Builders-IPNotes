"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RichEditor } from "@/components/rich-editor"
import { FileUploader } from "@/components/file-uploader"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, FileText, Edit3, Loader2, CheckCircle2 } from "lucide-react"

type CreationType = "write" | "upload" | null

export default function CreatePage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [creationType, setCreationType] = useState<CreationType>(null)
  const [content, setContent] = useState("")
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [contentType, setContentType] = useState("blog")
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))
  }, [router])

  const handleFileSelect = (file: File) => {
    setUploadedFile(file)
    // In production, extract text from PDF/DOC
    console.log("File selected:", file.name)
  }

  const handleSubmit = async () => {
    if (!title || (!content && !uploadedFile)) {
      alert("Please fill in all required fields")
      return
    }

    setIsSubmitting(true)
    try {
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Store the asset locally for demo
      const newAsset = {
        id: Math.random().toString(36).substr(2, 9),
        title,
        description,
        type: contentType,
        content: content || `Uploaded from ${uploadedFile?.name}`,
        views: 0,
        licenses: 0,
        royalties: 0,
        registeredDate: new Date().toISOString(),
        status: "pending",
      }

      const existing = JSON.parse(localStorage.getItem("ipAssets") || "[]")
      localStorage.setItem("ipAssets", JSON.stringify([...existing, newAsset]))

      router.push(`/register/${newAsset.id}`)
    } catch (error) {
      alert("An error occurred")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        </div>
      </div>
    )
  }

  if (!creationType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <Link href="/dashboard" className="text-sm text-primary hover:underline mb-4 inline-block">
              ← Back to Dashboard
            </Link>
            <h1 className="text-4xl font-bold mb-2">Create New IP Asset</h1>
            <p className="text-muted-foreground">Choose how you want to create your protected content</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.2 }}
            className="grid md:grid-cols-2 gap-8 max-w-2xl"
          >
            {/* Write Option */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => setCreationType("write")}
              className="group p-8 bg-card border border-border/60 rounded-xl hover:border-primary hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 text-left space-y-4"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Edit3 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-bold mb-2">Write New</h2>
                <p className="text-muted-foreground text-sm">
                  Use our rich editor to write and format your content directly
                </p>
              </div>
              <div className="flex items-center gap-2 text-primary text-sm font-medium">
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.button>

            {/* Upload Option */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              onClick={() => setCreationType("upload")}
              className="group p-8 bg-card border border-border/60 rounded-xl hover:border-primary hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 text-left space-y-4"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h2 className="text-xl font-bold mb-2">Upload File</h2>
                <p className="text-muted-foreground text-sm">Upload existing PDF, DOC, or other documents</p>
              </div>
              <div className="flex items-center gap-2 text-secondary text-sm font-medium">
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.button>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <button
              onClick={() => setCreationType(null)}
              className="text-sm text-primary hover:underline mb-4 inline-block"
            >
              ← Change method
            </button>
            <h1 className="text-3xl font-bold mb-2">
              {creationType === "write" ? "Write Your Content" : "Upload Your Content"}
            </h1>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="space-y-8"
        >
          {/* Title */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
            <Label htmlFor="title" className="text-sm font-semibold">
              Asset Title <span className="text-destructive">*</span>
            </Label>
            <Input
              id="title"
              placeholder="e.g., The Future of AI in Business"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-card border-border/60 h-12 text-base"
            />
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-3"
          >
            <Label htmlFor="description" className="text-sm font-semibold">
              Description
            </Label>
            <textarea
              id="description"
              placeholder="Brief description of your content..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full h-20 px-4 py-3 bg-card border border-border/60 rounded-lg outline-none focus:ring-2 focus:ring-primary/50"
            />
          </motion.div>

          {/* Content Type */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-3"
          >
            <Label htmlFor="type" className="text-sm font-semibold">
              Content Type
            </Label>
            <select
              id="type"
              value={contentType}
              onChange={(e) => setContentType(e.target.value)}
              className="w-full h-11 px-4 bg-card border border-border/60 rounded-lg outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="blog">Blog Post</option>
              <option value="note">Note</option>
              <option value="research">Research Paper</option>
              <option value="report">Report</option>
            </select>
          </motion.div>

          {/* Content Editor or File Uploader */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-3"
          >
            <Label className="text-sm font-semibold">
              {creationType === "write" ? "Write Content" : "Upload File"} <span className="text-destructive">*</span>
            </Label>

            {creationType === "write" ? (
              <RichEditor value={content} onChange={setContent} placeholder="Start typing your content here..." />
            ) : (
              <FileUploader
                onFileSelect={handleFileSelect}
                acceptedFormats={["pdf", "doc", "docx", "txt"]}
                maxSize={50}
              />
            )}
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex gap-4 pt-4"
          >
            <Button onClick={() => setCreationType(null)} variant="outline" className="flex-1 h-11">
              Back
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting || !title || (!content && !uploadedFile)}
              className="flex-1 h-11 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-primary-foreground font-medium"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Continue to IP Registration
                </>
              )}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
