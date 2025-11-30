"use client"

import type React from "react"
import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Upload, File, X, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"

interface FileUploaderProps {
  onFileSelect: (file: File) => void
  acceptedFormats?: string[]
  maxSize?: number // in MB
}

export function FileUploader({
  onFileSelect,
  acceptedFormats = ["pdf", "doc", "docx", "txt", "md"],
  maxSize = 10,
}: FileUploaderProps) {
  const [isDragActive, setIsDragActive] = useState(false)
  const [files, setFiles] = useState<File[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<"idle" | "success" | "error">("idle")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragActive(e.type === "dragenter" || e.type === "dragover")
  }

  const validateFile = (file: File) => {
    const ext = file.name.split(".").pop()?.toLowerCase()
    if (!ext || !acceptedFormats.includes(ext)) {
      setUploadStatus("error")
      return false
    }
    if (file.size > maxSize * 1024 * 1024) {
      setUploadStatus("error")
      return false
    }
    return true
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragActive(false)

    const droppedFiles = Array.from(e.dataTransfer.files)
    const validFile = droppedFiles.find((file) => validateFile(file))

    if (validFile) {
      processFile(validFile)
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0]
    if (file && validateFile(file)) {
      processFile(file)
    }
  }

  const processFile = async (file: File) => {
    setIsProcessing(true)
    setFiles([file])

    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsProcessing(false)
    setUploadStatus("success")
    onFileSelect(file)

    // Reset after 3 seconds
    setTimeout(() => {
      setUploadStatus("idle")
      setFiles([])
    }, 3000)
  }

  return (
    <div className="w-full space-y-4">
      {/* Upload Zone */}
      <motion.div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        whileHover={{ borderColor: "var(--color-primary)" }}
        className={`relative border-2 border-dashed rounded-xl p-8 transition-colors cursor-pointer ${
          isDragActive ? "border-primary bg-primary/5" : "border-border/40 hover:border-border/60 bg-muted/30"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileInput}
          accept={acceptedFormats.map((fmt) => `.${fmt}`).join(",")}
          className="hidden"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-3"
          onClick={() => fileInputRef.current?.click()}
        >
          <motion.div
            animate={isDragActive ? { scale: 1.1 } : { scale: 1 }}
            className="inline-block p-3 bg-primary/10 rounded-lg"
          >
            <Upload className="w-6 h-6 text-primary" />
          </motion.div>

          <div>
            <p className="font-semibold text-foreground">
              {isDragActive ? "Drop your file here" : "Drag & drop your file"}
            </p>
            <p className="text-sm text-muted-foreground">
              or click to browse ({acceptedFormats.join(", ").toUpperCase()})
            </p>
          </div>

          <p className="text-xs text-muted-foreground">Maximum file size: {maxSize}MB</p>

          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation()
              fileInputRef.current?.click()
            }}
          >
            Choose File
          </Button>
        </motion.div>
      </motion.div>

      {/* File List */}
      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-2"
          >
            {files.map((file, index) => (
              <motion.div
                key={`${file.name}-${index}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-3 p-3 bg-card border border-border/60 rounded-lg"
              >
                <File className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</p>
                </div>

                {isProcessing ? (
                  <Loader2 className="w-5 h-5 text-primary animate-spin flex-shrink-0" />
                ) : uploadStatus === "success" ? (
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                ) : uploadStatus === "error" ? (
                  <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                ) : (
                  <button
                    onClick={() => setFiles([])}
                    className="text-muted-foreground hover:text-foreground transition"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Status Messages */}
      <AnimatePresence>
        {uploadStatus === "success" && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-2 p-3 bg-green-100 text-green-800 rounded-lg text-sm dark:bg-green-900/30 dark:text-green-200"
          >
            <CheckCircle2 className="w-4 h-4" />
            File uploaded successfully!
          </motion.div>
        )}
        {uploadStatus === "error" && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded-lg text-sm border border-destructive/20"
          >
            <AlertCircle className="w-4 h-4" />
            Invalid file format or size too large
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
