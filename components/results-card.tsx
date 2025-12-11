"use client"

import { Copy, Check, X } from "lucide-react"
import { useState } from "react"

// Markdown Rendering Imports
import ReactMarkdown from "react-markdown"
import remarkMath from "remark-math"
import rehypeKatex from "rehype-katex"
import remarkGfm from "remark-gfm"

interface ResultsCardProps {
  result: string
  query: string
  onReset: () => void
}

const customComponents = {
  code({ node, inline, className, children, ...props }: any) {
    const match = /language-(\w+)/.exec(className || "")
    return !inline && match ? (
      <pre className="bg-muted/50 rounded-lg p-4 overflow-x-auto my-4 border border-border/50">
        <code className="text-sm text-foreground/80 font-mono">{String(children).replace(/\n$/, "")}</code>
      </pre>
    ) : (
      <code className="bg-muted/50 px-2 py-1 rounded text-sm font-mono text-foreground/80" {...props}>
        {children}
      </code>
    )
  },

  table: ({ children }: any) => (
    <div className="overflow-x-auto my-4 rounded-lg border border-border/70">
      <table className="min-w-full border-collapse text-sm">{children}</table>
    </div>
  ),
  th: ({ children }: any) => (
    <th className="border-b border-border/70 bg-muted/50 p-3 text-left font-bold text-foreground">{children}</th>
  ),
  td: ({ children }: any) => <td className="border-b border-border/70 p-3 text-foreground/80">{children}</td>,
  h1: ({ children }: any) => <h1 className="text-3xl font-extrabold mt-8 mb-4 text-primary">{children}</h1>,
  h2: ({ children }: any) => <h2 className="text-2xl font-bold mt-6 mb-3 text-foreground">{children}</h2>,
  h3: ({ children }: any) => <h3 className="text-xl font-semibold mt-4 mb-2 text-foreground/90">{children}</h3>,
  blockquote: ({ children }: any) => (
    <blockquote className="border-l-4 border-primary/70 pl-4 py-2 my-4 italic text-muted-foreground bg-muted/30 rounded-r-md">
      {children}
    </blockquote>
  ),
}

export default function ResultsCard({ result, query, onReset }: ResultsCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="w-full space-y-4 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="bg-card border border-border/50 rounded-2xl p-10 shadow-sm hover:shadow-lg transition-all duration-300 group">
        <div className="space-y-5">
          <div>
            <p className="text-sm text-muted-foreground font-medium mb-3">Question</p>
            <p className="text-lg foreground font-medium text-balance">{query}</p>
          </div>

          <div className="w-full h-px bg-border/30"></div>

          <div className="flex justify-between items-start gap-6">
            <div className="flex-1 prose dark:prose-invert max-w-none text-base md:text-lg">
              <p className="text-sm text-muted-foreground font-medium mb-3">Response</p>

              <ReactMarkdown
                remarkPlugins={[remarkGfm, remarkMath]}
                rehypePlugins={[rehypeKatex]}
                components={customComponents}
              >
                {result}
              </ReactMarkdown>
            </div>

            <div className="flex-shrink-0 flex gap-2">
              <button
                onClick={handleCopy}
                className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95"
                title="Copy response"
              >
                {copied ? <Check size={18} className="text-primary" /> : <Copy size={18} />}
              </button>
              <button
                onClick={onReset}
                className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95"
                title="Remove response"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
