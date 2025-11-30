"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Bold,
  Italic,
  Underline,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Code,
  LinkIcon,
  ImageIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
} from "lucide-react"

interface RichEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function RichEditor({ value, onChange, placeholder = "Start writing your content..." }: RichEditorProps) {
  const [isFocused, setIsFocused] = useState(false)
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null)

  const toolbarGroups = [
    {
      name: "formatting",
      tools: [
        { icon: Bold, label: "Bold", hotkey: "Ctrl+B" },
        { icon: Italic, label: "Italic", hotkey: "Ctrl+I" },
        { icon: Underline, label: "Underline", hotkey: "Ctrl+U" },
      ],
    },
    {
      name: "structure",
      tools: [
        { icon: Heading2, label: "Heading", hotkey: "Ctrl+Alt+1" },
        { icon: List, label: "Bullet List", hotkey: "Ctrl+Shift+8" },
        { icon: ListOrdered, label: "Numbered List", hotkey: "Ctrl+Shift+7" },
      ],
    },
    {
      name: "block",
      tools: [
        { icon: Quote, label: "Quote", hotkey: "Ctrl+Shift+B" },
        { icon: Code, label: "Code Block", hotkey: "Ctrl+Alt+C" },
      ],
    },
    {
      name: "inline",
      tools: [{ icon: LinkIcon, label: "Link", hotkey: "Ctrl+K" }],
    },
    {
      name: "media",
      tools: [{ icon: ImageIcon, label: "Image", hotkey: "Ctrl+Shift+I" }],
    },
    {
      name: "alignment",
      tools: [
        { icon: AlignLeft, label: "Align Left", hotkey: "Ctrl+L" },
        { icon: AlignCenter, label: "Align Center", hotkey: "Ctrl+E" },
        { icon: AlignRight, label: "Align Right", hotkey: "Ctrl+R" },
      ],
    },
  ]

  const handleToolClick = (label: string) => {
    setSelectedStyle(label)
    // In production, integrate with TipTap or similar
    console.log(`Applied: ${label}`)
  }

  return (
    <div className="w-full space-y-4">
      {/* Toolbar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border border-border/60 rounded-t-lg p-3 space-y-2"
      >
        {toolbarGroups.map((group) => (
          <div
            key={group.name}
            className="flex items-center gap-1 pb-2 last:pb-0 last:border-0 border-b border-border/30"
          >
            {group.tools.map((tool) => {
              const Icon = tool.icon
              return (
                <motion.button
                  key={tool.label}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleToolClick(tool.label)}
                  title={`${tool.label} (${tool.hotkey})`}
                  className={`p-2 rounded-lg transition-colors ${
                    selectedStyle === tool.label
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </motion.button>
              )
            })}
          </div>
        ))}
      </motion.div>

      {/* Editor Area */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`relative rounded-b-lg border-2 transition-colors ${
          isFocused ? "border-primary bg-primary/5" : "border-border/60 bg-background"
        }`}
      >
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="w-full h-96 p-6 bg-transparent border-none outline-none resize-none text-foreground placeholder:text-muted-foreground/60"
        />

        {/* Word Count */}
        <div className="absolute bottom-3 right-3 text-xs text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">
          {value.split(/\s+/).filter(Boolean).length} words
        </div>
      </motion.div>

      {/* Character Count */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{value.length} characters</span>
        <span className="text-primary font-medium">{Math.ceil(value.length / 5)} min read</span>
      </div>
    </div>
  )
}
