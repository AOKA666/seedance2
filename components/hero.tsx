"use client"

import { Suspense, useRef } from "react"
import { Canvas } from "@react-three/fiber"
import { motion } from "framer-motion"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { Scene } from "@/components/scene"
import { ArrowDown } from "lucide-react"

export function Hero() {
  const container = useRef(null)

  useGSAP(
    () => {
      const tl = gsap.timeline()
      tl.fromTo(
        ".hero-title span",
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 1, ease: "power3.out" },
      )
        .fromTo(
          ".hero-subtitle",
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.6",
        )
        .fromTo(
          ".hero-badge",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.5",
        )
        .fromTo(
          ".hero-button",
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8, ease: "elastic.out(1, 0.5)" },
          "-=0.4",
        )
    },
    { scope: container },
  )

  const title = "Experience Seedance 2.0 Video Generation"
  const splitTitle = title.split(" ").map((word, i) => (
    <span key={i} className="inline-block overflow-hidden">
      <span className="inline-block">{word}&nbsp;</span>
    </span>
  ))

  const handleScrollToGenerator = () => {
    const el = document.getElementById("demo-generator")
    if (el) {
      gsap.to(window, {
        duration: 1.2,
        scrollTo: { y: el, offsetY: 40 },
        ease: "power3.inOut",
      })
    }
  }

  return (
    <div ref={container} className="relative w-full h-screen overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient overlay for readability */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#0a0a0a]/40 via-transparent to-[#0a0a0a]/80" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <div className="hero-badge mb-6">
          <span className="inline-flex items-center gap-2 bg-white/[0.08] border border-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm text-neutral-300">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            Based on official Seedance 2.0 demo inputs
          </span>
        </div>

        <h1 className="hero-title font-bold text-4xl md:text-6xl lg:text-7xl mb-6 tracking-tight text-white max-w-4xl leading-tight text-balance">
          {splitTitle}
        </h1>

        <motion.p
          className="hero-subtitle text-lg md:text-xl max-w-xl mb-10 text-neutral-400 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          Based on official Seedance 2.0 demo inputs.
        </motion.p>

        <motion.button
          onClick={handleScrollToGenerator}
          className="hero-button flex items-center gap-3 bg-white text-[#0a0a0a] font-semibold py-3.5 px-8 rounded-full transition-transform duration-300 text-base"
          whileHover={{ scale: 1.05, transition: { type: "spring", stiffness: 300 } }}
          whileTap={{ scale: 0.95 }}
        >
          Generate with official examples
          <ArrowDown size={18} />
        </motion.button>
      </div>
    </div>
  )
}
