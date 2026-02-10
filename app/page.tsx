"use client"

import { useState, useRef } from "react"
import { Hero } from "@/components/hero"
import { DemoGenerator, type DemoSection } from "@/components/demo-generator"
import { ResultSection } from "@/components/result-section"
import { UnlockModal } from "@/components/unlock-modal"
import { motion, AnimatePresence } from "framer-motion"
import gsap from "gsap"

export default function Home() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [result, setResult] = useState<
    { sectionId: string; sectionLabel: string; prompt: string; output: string } | null
  >(null)
  const [showModal, setShowModal] = useState(false)
  const resultRef = useRef<HTMLDivElement>(null)

  const handleGenerate = (section: DemoSection) => {
    setIsGenerating(true)
    setResult(null)

    setTimeout(() => {
      setIsGenerating(false)
      setResult({
        sectionId: section.id,
        sectionLabel: section.label,
        prompt: section.prompt,
        output: section.output,
      })

      // Scroll to result after a brief render delay
      setTimeout(() => {
        if (resultRef.current) {
          gsap.to(window, {
            duration: 1,
            scrollTo: { y: resultRef.current, offsetY: 40 },
            ease: "power3.inOut",
          })
        }
      }, 100)
    }, 2500)
  }

  const handleGenerateAgain = () => {
    setResult(null)
    const el = document.getElementById("demo-generator")
    if (el) {
      gsap.to(window, {
        duration: 1,
        scrollTo: { y: el, offsetY: 40 },
        ease: "power3.inOut",
      })
    }
  }

  return (
    <>
      <Hero />
      <DemoGenerator onGenerate={handleGenerate} isGenerating={isGenerating} />

      <AnimatePresence>
        {result && (
          <motion.div
            ref={resultRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ResultSection
              sectionLabel={result.sectionLabel}
              promptText={result.prompt}
              outputUrl={result.output}
              onTryCustom={() => setShowModal(true)}
              onGenerateAgain={handleGenerateAgain}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <UnlockModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  )
}
