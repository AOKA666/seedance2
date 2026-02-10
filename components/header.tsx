"use client"

import { motion } from "framer-motion"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { useRef } from "react"
import { Zap } from "lucide-react"

export function Header() {
  const headerRef = useRef(null)

  useGSAP(() => {
    gsap.from(headerRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 2,
    })
  }, [])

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
    <motion.header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 p-4">
      <div className="container mx-auto flex justify-between items-center bg-black/20 backdrop-blur-md py-3 px-5 rounded-full border border-white/[0.06]">
        <a href="/" className="text-white font-bold text-base flex items-center gap-2">
          <Zap size={18} className="text-emerald-400" />
          Seedance 2.0
        </a>
        <motion.button
          onClick={handleScrollToGenerator}
          className="bg-white text-[#0a0a0a] font-semibold text-sm py-2 px-5 rounded-full"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Try Demo
        </motion.button>
      </div>
    </motion.header>
  )
}
