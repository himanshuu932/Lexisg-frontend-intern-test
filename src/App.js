"use client"

import { useState, useRef } from "react"
import { ExternalLink, FileText, Loader2, Search, Paperclip, X, MessageCircle, Scale } from "lucide-react"

// Utility function for conditional classes
const cn = (...classes) => {
  return classes.filter(Boolean).join(" ")
}

// Button Component
const Button = ({
  children,
  onClick,
  disabled,
  className = "",
  variant = "default",
  size = "default",
  type = "button",
}) => {
  const baseClasses =
    "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-95"

  const variants = {
    default:
      "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-md hover:shadow-lg",
    outline:
      "border-2 border-gray-200 bg-white hover:bg-gray-50 text-gray-700 hover:border-gray-300 shadow-sm hover:shadow-md",
    ghost: "hover:bg-gray-100 text-gray-700 hover:text-gray-900",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
  }

  const sizes = {
    default: "h-11 py-2.5 px-6",
    sm: "h-9 px-4 text-xs",
    lg: "h-12 px-8 text-base",
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(baseClasses, variants[variant], sizes[size], className)}
    >
      {children}
    </button>
  )
}

// Card Components
const Card = ({ children, className = "" }) => (
  <div
    className={cn(
      "rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-200",
      className,
    )}
  >
    {children}
  </div>
)

const CardContent = ({ children, className = "" }) => <div className={cn("p-4 sm:p-6", className)}>{children}</div>

// Textarea Component
const Textarea = ({ value, onChange, placeholder, className = "", disabled, onKeyDown }) => (
  <textarea
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    disabled={disabled}
    onKeyDown={onKeyDown}
    className={cn(
      "flex min-h-[100px] sm:min-h-[120px] w-full rounded-lg border-2 border-gray-200 bg-white px-4 py-3 text-sm placeholder:text-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-50 transition-colors duration-200 resize-none",
      className,
    )}
  />
)

// Badge Component
const Badge = ({ children, variant = "default", className = "" }) => {
  const variants = {
    default: "bg-blue-100 text-blue-800 border border-blue-200",
    secondary: "bg-gray-100 text-gray-800 border border-gray-200",
    success: "bg-green-100 text-green-800 border border-green-200",
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        variants[variant],
        className,
      )}
    >
      {children}
    </div>
  )
}

// Main App Component
function App() {
  const [query, setQuery] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [messages, setMessages] = useState([])
  const [attachedFiles, setAttachedFiles] = useState([])
  const fileInputRef = useRef(null)

  // Simulated document analysis response
  const simulateDocumentAnalysis = async (question) => {
    return {
      answer:
        "Yes, under Section 166 of the Motor Vehicles Act, 1988, the claimants are entitled to an addition for future prospects even when the deceased was self-employed and aged 54–55 years at the time of the accident. In Dani Devi v. Pritam Singh, the Court held that 10% of the deceased's annual income should be added as future prospects.",
      citations: [
        {
          text: "as the age of the deceased at the time of accident was held to be about 54-55 years by the learned Tribunal, being self-employed, as such, 10% of annual income should have been awarded on account of future prospects.",
          source: "Dani_Devi_v_Pritam_Singh.pdf",
          link: "https://lexisingapore-my.sharepoint.com/:b:/g/personal/harshit_lexi_sg/EdOegeiR_gdBvQxdyW4xE6oBCDgj5E4Bo5wjvhPHpqgIuQ?e=TEu4vz",
          paragraph: "Para 7",
          page: 3,
        },
      ],
      documentsAnalyzed: 1,
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!query.trim()) return

    // Add user message
    const userMessage = {
      type: "user",
      content: query,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])

    // Add thinking state
    const thinkingMessage = {
      type: "thinking",
      content: "Analyzing documents and searching for relevant citations...",
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, thinkingMessage])

    setIsLoading(true)
    const currentQuery = query
    setQuery("")

    try {
      // Simulate thinking time
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const result = await simulateDocumentAnalysis(currentQuery)

      // Remove thinking message and add response
      setMessages((prev) => {
        const withoutThinking = prev.filter((msg) => msg.type !== "thinking")
        return [
          ...withoutThinking,
          {
            type: "assistant",
            content: result.answer,
            analysis: result,
            timestamp: new Date(),
          },
        ]
      })
    } catch (error) {
      console.error("Error analyzing documents:", error)
      setMessages((prev) => prev.filter((msg) => msg.type !== "thinking"))
    } finally {
      setIsLoading(false)
    }
  }

  const handleCitationClick = (citation) => {
    window.open(citation.link, "_blank")
  }

  const loadExampleQuery = () => {
    setQuery(
      "In a motor accident claim where the deceased was self-employed and aged 54–55 years at the time of death, is the claimant entitled to an addition towards future prospects in computing compensation under Section 166 of the Motor Vehicles Act, 1988? If so, how much?",
    )
  }

  const handleFileAttach = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || [])
    setAttachedFiles((prev) => [...prev, ...files])
  }

  const removeFile = (index) => {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
              <Scale className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-lg sm:text-xl font-bold text-gray-900 truncate">Lexi Legal Assistant</h1>
              <p className="text-xs sm:text-sm text-gray-600 truncate">AI-powered legal research with citations</p>
            </div>
            <Badge variant="success" className="hidden sm:inline-flex">
              Online
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {/* Welcome Message */}
        {messages.length === 0 && (
          <div className="text-center py-8 sm:py-12">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-lg">
              <MessageCircle className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Welcome to Lexi Legal Assistant</h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto mb-6">
              Ask complex legal questions and get comprehensive answers with supporting citations from legal documents.
            </p>
            <Button onClick={loadExampleQuery} variant="outline" size="sm">
              Try Example Query
            </Button>
          </div>
        )}

        {/* Chat Messages */}
        {messages.length > 0 && (
          <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
            {messages.map((message, index) => (
              <div key={index} className="space-y-4">
                {message.type === "user" && (
                  <div className="flex justify-end">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl rounded-br-md px-4 py-3 max-w-[85%] sm:max-w-3xl shadow-lg">
                      <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">{message.content}</p>
                    </div>
                  </div>
                )}

                {message.type === "thinking" && (
                  <div className="flex items-center gap-3 text-gray-500 px-4">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <Loader2 className="w-4 h-4 animate-spin" />
                    </div>
                    <p className="text-sm italic">{message.content}</p>
                  </div>
                )}

                {message.type === "assistant" && (
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <Scale className="w-4 h-4 text-white" />
                      </div>
                      <div className="bg-white rounded-2xl rounded-bl-md border border-gray-200 p-4 sm:p-6 shadow-sm flex-1 max-w-[85%] sm:max-w-none">
                        <p className="text-gray-800 leading-relaxed text-sm sm:text-base">{message.content}</p>
                      </div>
                    </div>

                    {message.analysis?.citations && message.analysis.citations.length > 0 && (
                      <div className="ml-11 space-y-3">
                        <div className="flex items-center gap-2">
                          <div className="w-1 h-4 bg-blue-500 rounded-full"></div>
                          <p className="text-sm font-semibold text-gray-700">Supporting Citations</p>
                        </div>
                        {message.analysis.citations.map((citation, citIndex) => (
                          <Card key={citIndex} className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
                            <CardContent className="p-4">
                              <div className="space-y-3">
                                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                                  <blockquote className="text-gray-700 italic flex-1 text-sm leading-relaxed">
                                    "{citation.text}"
                                  </blockquote>
                                  {citation.paragraph && (
                                    <Badge variant="default" className="self-start">
                                      {citation.paragraph}
                                    </Badge>
                                  )}
                                </div>
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                  <span className="text-xs text-gray-600 font-medium">📄 {citation.source}</span>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleCitationClick(citation)}
                                    className="self-start sm:self-auto"
                                  >
                                    <ExternalLink className="h-3 w-3 mr-1" />
                                    View Document
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Input Form */}
        <Card className="bg-white shadow-lg border-2 border-gray-200 sticky bottom-4 sm:bottom-6">
          <CardContent className="p-4 sm:p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Ask a legal question</label>

                {/* Attached Files */}
                {attachedFiles.length > 0 && (
                  <div className="mb-4 space-y-2">
                    <p className="text-xs font-medium text-gray-600 mb-2">Attached Files:</p>
                    <div className="grid gap-2">
                      {attachedFiles.map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 bg-gray-50 rounded-lg px-3 py-2 border border-gray-200"
                        >
                          <FileText className="w-4 h-4 text-blue-600 flex-shrink-0" />
                          <span className="text-sm text-gray-700 flex-1 truncate">{file.name}</span>
                          <button
                            type="button"
                            onClick={() => removeFile(index)}
                            className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded-full hover:bg-red-50"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <Textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="In a motor accident claim where the deceased was self-employed and aged 54–55 years at the time of death, is the claimant entitled to an addition towards future prospects in computing compensation under Section 166 of the Motor Vehicles Act, 1988? If so, how much?"
                  disabled={isLoading}
                />
                <p className="text-xs text-gray-500 mt-2">
                  Press <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-xs">Cmd</kbd> +{" "}
                  <kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-xs">Enter</kbd> to submit
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 order-2 sm:order-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleFileAttach}
                    disabled={isLoading}
                    className="flex-1 sm:flex-none bg-transparent"
                  >
                    <Paperclip className="w-4 h-4 mr-2" />
                    Attach Files
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={loadExampleQuery}
                    disabled={isLoading}
                    className="flex-1 sm:flex-none"
                  >
                    Load Example
                  </Button>
                </div>

                <Button
                  type="submit"
                  disabled={!query.trim() || isLoading}
                  size="lg"
                  className="order-1 sm:order-2 w-full sm:w-auto"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4 mr-2" />
                      Ask Lexi
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.txt"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    </div>
  )
}

export default App
