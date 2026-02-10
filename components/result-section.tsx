"use client"

import { useRef, useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { RotateCcw, Unlock, Play, Pause } from "lucide-react"

interface ResultSectionProps {
  sectionLabel: string
  promptText: string
  outputUrl: string
  onTryCustom: () => void
  onGenerateAgain: () => void
}

export function ResultSection({
  sectionLabel,
  promptText,
  outputUrl,
  onTryCustom,
  onGenerateAgain,
}: ResultSectionProps) {
  const container = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)

  useGSAP(
    () => {
      const tl = gsap.timeline()
      tl.from(".result-header", {
        opacity: 0,
        y: 30,
        duration: 0.6,
        ease: "power3.out",
      })
        .from(
          ".result-video",
          {
            opacity: 0,
            y: 20,
            scale: 0.98,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.3",
        )
        .from(
          ".result-meta",
          {
            opacity: 0,
            y: 20,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.3",
        )
        .from(
          ".result-actions",
          {
            opacity: 0,
            y: 20,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.2",
        )
    },
    { scope: container },
  )

  useEffect(() => {
    if (!videoRef.current) return

    if (isPlaying) {
      videoRef.current.play().catch(() => {})
    } else {
      videoRef.current.pause()
    }
  }, [isPlaying])

  return (
    <section ref={container} className="py-24 md:py-32 border-t border-white/5">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="result-header text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-3 text-white">Result Preview</h2>
          <p className="text-neutral-400 text-lg">Official Seedance 2.0 demo output</p>
        </div>

        <div className="result-video relative rounded-2xl overflow-hidden bg-[#111] border border-white/10 mb-6">
          <div className="aspect-video relative">
            <video
              ref={videoRef}
              src={outputUrl}
              muted
              loop
              playsInline
              autoPlay
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute bottom-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:bg-black/80"
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
          </div>
        </div>

        <div className="result-meta mb-10 text-center">
          <p className="text-xs text-neutral-500 mb-4">
            This video is generated from the locked section below.
          </p>
          <div className="flex flex-wrap gap-2.5 justify-center">
            <span className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/[0.08] rounded-full px-4 py-1.5 text-xs text-neutral-400">
              Source: {sectionLabel}
            </span>
            <span className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/[0.08] rounded-full px-4 py-1.5 text-xs text-neutral-400">
              Prompt: {promptText}
            </span>
          </div>
        </div>

        <div className="result-actions flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            onClick={onTryCustom}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center justify-center gap-3 bg-white text-[#0a0a0a] font-semibold py-3.5 px-8 rounded-full text-base"
          >
            <Unlock size={18} />
            Try custom image or prompt
          </motion.button>
          <motion.button
            onClick={onGenerateAgain}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center justify-center gap-3 border-2 border-white/15 text-white font-semibold py-3.5 px-8 rounded-full text-base hover:border-white/30 transition-colors bg-transparent"
          >
            <RotateCcw size={18} />
            Generate again
          </motion.button>
        </div>
      </div>
    </section>
  )
}
