"use client"

import React, { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Mail, ArrowRight, Sparkles } from "lucide-react"

interface UnlockModalProps {
  isOpen: boolean
  onClose: () => void
}

export function UnlockModal({ isOpen, onClose }: UnlockModalProps) {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [honeypot, setHoneypot] = useState("")
  const successTimer = useRef<NodeJS.Timeout | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (honeypot.trim().length > 0) return

    const normalizedEmail = email.trim().toLowerCase()

    if (!normalizedEmail) {
      setError("Please enter your email address.")
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(normalizedEmail)) {
      setError("Please enter a valid email address.")
      return
    }

    setIsSubmitting(true)

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalizedEmail }),
      })

      const data = await res.json()
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || "Something went wrong.")
      }

      setSubmitted(true)
      successTimer.current = setTimeout(() => {
        handleClose()
      }, 2500)
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError("Something went wrong. Please try again.")
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  useEffect(() => {
    return () => {
      if (successTimer.current) clearTimeout(successTimer.current)
    }
  }, [])

  const handleClose = () => {
    setEmail("")
    setError("")
    setSubmitted(false)
    setIsSubmitting(false)
    setHoneypot("")
    if (successTimer.current) {
      clearTimeout(successTimer.current)
      successTimer.current = null
    }
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Overlay */}
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={handleClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-md bg-[#0b0b0d] border border-white/10 rounded-2xl overflow-hidden shadow-[0_30px_120px_-40px_rgba(0,0,0,0.8)]"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
          >
            <div className="absolute inset-x-16 -top-24 h-40 blur-3xl bg-gradient-to-r from-emerald-400/10 via-white/5 to-cyan-400/10" />

            {/* Header */}
            <div className="flex items-start gap-3 p-6 pb-0 relative z-10">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 border border-white/10 text-white">
                <Sparkles size={18} />
              </div>
              <div className="flex-1">
                <p className="text-xs uppercase tracking-[0.2em] text-white/60 mb-1">Early Access</p>
                <h3 className="text-2xl font-semibold text-white leading-tight">Unlock Custom Generation</h3>
              </div>
              <button
                onClick={handleClose}
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors text-neutral-400"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 relative z-10">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                  >
                    <p className="text-neutral-300/90 mb-2 leading-relaxed text-sm">
                      Seedance 2.0 currently supports custom images, videos, and prompts via API access only.
                    </p>
                    <p className="text-neutral-400 mb-6 leading-relaxed text-sm">
                      We'll unlock full custom generation the moment it becomes publicly available.
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-3">
                      <input
                        type="text"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                        className="hidden"
                        tabIndex={-1}
                        aria-hidden
                      />
                      <div className="relative">
                        <Mail
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500"
                        />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value)
                            setError("")
                          }}
                          placeholder="Your email address"
                          className="w-full bg-white/[0.06] border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/30 transition-colors"
                          autoFocus
                        />
                      </div>
                      {error && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-400 text-sm"
                        >
                          {error}
                        </motion.p>
                      )}
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex items-center justify-center gap-2 bg-white text-[#0a0a0a] font-semibold py-3.5 rounded-xl text-sm disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_10px_40px_-18px_rgba(255,255,255,0.4)]"
                        whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.99 }}
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-[#0a0a0a]/30 border-t-[#0a0a0a] rounded-full animate-spin" />
                            Submitting...
                          </span>
                        ) : (
                          <>
                            Notify me when custom generation is ready
                            <ArrowRight size={16} />
                          </>
                        )}
                      </motion.button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="text-center py-6 space-y-4"
                  >
                    <div className="w-16 h-16 bg-emerald-500/15 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto">
                      <motion.svg
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                      >
                        <motion.path
                          d="M20 6L9 17l-5-5"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.5, delay: 0.1 }}
                        />
                      </motion.svg>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-xl font-semibold text-white">You're on the list ✨</h4>
                      <p className="text-neutral-300 text-sm leading-relaxed">
                        We'll notify you as soon as custom Seedance 2.0 generation becomes available.
                      </p>
                    </div>
                    <motion.button
                      type="button"
                      onClick={handleClose}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm rounded-lg border border-white/15 text-white/90 hover:border-white/30 transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Close
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="px-6 pb-5 text-center text-xs text-neutral-600">No spam. Early access only.</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
