"use client"

import { useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { Play, Sparkles, Upload, X } from "lucide-react"
import NextImage from "next/image"

const sectionCollections = [
  {
    id: "section1",
    label: "Section 1",
    summary: "Perfume meets face cream",
    prompt: "Replace the perfume in the video with the face cream in the picture.",
    output: "/images/section1/output.mp4",
    assets: [
      {
        id: "section1-video",
        label: "Demo Video",
        type: "video" as const,
        src: "/images/section1/demo-video.mp4",
        poster: "/images/section1/demo-image.jpg",
      },
      {
        id: "section1-image",
        label: "Reference Image",
        type: "image" as const,
        src: "/images/section1/demo-image.jpg",
      },
    ],
  },
  {
    id: "section2",
    label: "Section 2",
    summary: "Guitar image joins backstage",
    prompt:
      "Add the image of the man playing guitar to the left rear position in the video, and add the sound of a guitar to the background music.",
    output: "/images/section2/output.mp4",
    assets: [
      {
        id: "section2-video",
        label: "Demo Video",
        type: "video" as const,
        src: "/images/section2/demo-video.mp4",
        poster: "/images/section2/demo-image.png",
      },
      {
        id: "section2-image",
        label: "Reference Image",
        type: "image" as const,
        src: "/images/section2/demo-image.png",
      },
    ],
  },
  {
    id: "section3",
    label: "Section 3",
    summary: "Museum window story arc",
    prompt:
      "In video 1, the arched window opens, leading into the interior of the art museum; the next scene is video 2. The camera then moves into the painting, leading into video 3.",
    output: "/images/section3/output.mp4",
    assets: [
      {
        id: "section3-video-1",
        label: "Demo Video 1",
        type: "video" as const,
        src: "/images/section3/demo-video.mp4",
      },
      {
        id: "section3-video-2",
        label: "Demo Video 2",
        type: "video" as const,
        src: "/images/section3/demo-video2.mp4",
      },
      {
        id: "section3-video-3",
        label: "Demo Video 3",
        type: "video" as const,
        src: "/images/section3/demo-video3.mp4",
      },
    ],
  },
] as const

export type DemoSection = (typeof sectionCollections)[number]
export type DemoAsset = DemoSection["assets"][number]

const initialSectionSelections = sectionCollections.map((section) => ({
  section,
  asset: section.assets[0]!,
}))

interface PreviewSlot {
  sectionId: string
  asset: DemoAsset
}

interface DemoGeneratorProps {
  onGenerate: (section: DemoSection) => void
  isGenerating: boolean
}

export function DemoGenerator({ onGenerate, isGenerating }: DemoGeneratorProps) {
  const container = useRef<HTMLDivElement>(null)
  const [lockedSectionId, setLockedSectionId] = useState<string | null>(null)
  const [previewSlots, setPreviewSlots] = useState<(PreviewSlot | null)[]>([null, null, null])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeSlot, setActiveSlot] = useState(0)

  const selectedSection = sectionCollections.find((section) => section.id === lockedSectionId) ?? null
  const filledSlots = previewSlots.filter(Boolean).length
  const canGenerate = Boolean(selectedSection && filledSlots > 0 && !isGenerating)

  const nextEmptySlot = previewSlots.findIndex((slot) => slot === null)

  useGSAP(
    () => {
      gsap.from(".demo-header", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      })

      gsap.from(".section-grid", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
      })

      gsap.from(".prompt-panel", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        delay: 0.4,
        ease: "power3.out",
      })
    },
    { scope: container },
  )

  const openSectionSelector = (clickedSlot: number) => {
    const targetSlot = nextEmptySlot !== -1 ? nextEmptySlot : clickedSlot
    setActiveSlot(Math.min(targetSlot, previewSlots.length - 1))
    setIsModalOpen(true)
  }

  const confirmSelection = (section: DemoSection, asset: DemoAsset) => {
    if (lockedSectionId && lockedSectionId !== section.id) {
      return
    }
    setLockedSectionId(section.id)
    setPreviewSlots((prev) => {
      const updated = [...prev]
      updated[activeSlot] = { sectionId: section.id, asset }
      return updated
    })
    setIsModalOpen(false)
  }

  const usedAssetIds = previewSlots.filter(Boolean).map((slot) => slot!.asset.id)
  const baseRemainingSectionAssets = selectedSection
    ? selectedSection.assets.filter((asset) => !usedAssetIds.includes(asset.id))
    : []
  const slotSpecificAssets = (() => {
    if (!selectedSection) {
      return baseRemainingSectionAssets
    }
    if (selectedSection.id === "section3" && activeSlot === 1) {
      return baseRemainingSectionAssets.filter((asset) => asset.id === "section3-video-2")
    }
    return baseRemainingSectionAssets
  })()

  return (
    <section ref={container} id="demo-generator" className="py-24 md:py-32">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="demo-header text-center mb-14">
          <span className="inline-block text-sm font-semibold uppercase tracking-widest text-neutral-500 mb-4">
            Official Demo Generator
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white text-balance">
            How to use Seedance 2.0
          </h2>
          <p className="text-lg text-neutral-400 max-w-xl mx-auto leading-relaxed">
            Start by clicking Slot 1 to pick one of the three hero demo clips. The first modal only shows those three videos.
            Once you lock a section, Slots 2 and 3 can only pull from the rest of that section’s assets (output.mp4 stays hidden).
          </p>
        </div>

        <div className="section-grid grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {previewSlots.map((preview, index) => {
            const slotNumber = index + 1
            const upcomingSlot = preview === null && nextEmptySlot === index
            return (
              <button
                key={`slot-${slotNumber}`}
                type="button"
                onClick={() => openSectionSelector(index)}
                className={`flex flex-col items-center gap-3 rounded-3xl border-2 p-5 transition ${
                  preview
                    ? "border-emerald-400 bg-emerald-400/10"
                    : upcomingSlot
                    ? "border-white/30 bg-white/[0.04] hover:border-white/60"
                    : "border-white/10 bg-white/[0.02] hover:border-white/30"
                }`}
              >
                <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0c]">
                  {preview ? (
                    preview.asset.type === "video" ? (
                      <video
                        src={preview.asset.src}
                        poster={preview.asset.poster}
                        muted
                        loop
                        playsInline
                        autoPlay
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <NextImage src={preview.asset.src} alt={preview.asset.label} fill className="object-cover" />
                    )
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-neutral-400">
                      <Upload size={32} />
                      <span className="text-xs uppercase tracking-[0.4em]">Upload {slotNumber}</span>
                      <span className="text-[10px] text-neutral-500">Click to add media</span>
                    </div>
                  )}
                  {!preview && <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />}
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-white">Slot {slotNumber}</p>
                  <p className="text-xs text-neutral-400">
                    {preview
                      ? `Added from ${sectionCollections.find((section) => section.id === preview.sectionId)?.label ?? "section"}`
                      : slotNumber === 1
                      ? "Start here"
                      : nextEmptySlot <= index
                      ? "Awaiting previous uploads"
                      : "Ready when you are"}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        <div className="prompt-panel rounded-3xl border border-white/10 bg-white/[0.04] p-6 mb-10">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Prompt</p>
            <span className="text-xs text-emerald-300">{selectedSection ? "Locked" : "Select your first upload"}</span>
          </div>
          <p className="text-lg text-white leading-relaxed min-h-[90px]">
            {selectedSection
              ? selectedSection.prompt
              : "Upload at least one asset to lock a section. Subsequent uploads must reuse that section, but you can still fill every slot before generating."}
          </p>
        </div>

        <div className="flex justify-center">
          <motion.button
            onClick={() => selectedSection && onGenerate(selectedSection)}
            disabled={!canGenerate}
            className={`flex items-center gap-3 rounded-full px-10 py-4 text-lg font-semibold transition ${
              canGenerate
                ? "bg-white text-[#0a0a0a] hover:shadow-[0_0_40px_rgba(255,255,255,0.12)]"
                : "bg-white/10 text-white/40 cursor-not-allowed"
            }`}
            whileHover={canGenerate ? { scale: 1.03 } : {}}
            whileTap={canGenerate ? { scale: 0.97 } : {}}
          >
            <AnimatePresence mode="wait">
              {isGenerating ? (
                <motion.span
                  key="generating"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-3"
                >
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#0a0a0a]/30 border-t-[#0a0a0a]" />
                  Generating...
                </motion.span>
              ) : (
                <motion.span
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-3"
                >
                  <Sparkles size={20} />
                  Generate video
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            key="section-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 20 }}
              className="relative z-10 w-full max-w-4xl rounded-3xl border border-white/10 bg-[#0f0f0f] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-neutral-500">Upload media</p>
                  <h3 className="text-2xl font-bold tracking-tight text-white">
                    Choose an asset for slot {activeSlot + 1}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-full border border-white/20 bg-white/5 p-2 text-white/70 transition hover:bg-white/10"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="grid gap-4">
                {!selectedSection ? (
                  <div className="grid gap-4">
                    {initialSectionSelections.map(({ section, asset }) => (
                      <button
                        key={section.id}
                        type="button"
                        onClick={() => confirmSelection(section, asset)}
                        className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 text-left transition hover:border-white/30"
                      >
                        <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
                          <video
                            src={asset.src}
                            poster={asset.poster}
                            muted
                            loop
                            playsInline
                            autoPlay
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                          <div className="absolute left-4 bottom-4 flex w-full flex-col gap-1 text-white">
                            <p className="text-sm uppercase tracking-[0.3em] text-white/70">Demo video</p>
                            <p className="text-lg font-semibold">{section.label}</p>
                            <p className="text-xs text-neutral-300">{section.summary}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Section</p>
                        <p className="text-lg font-semibold text-white">{selectedSection.label}</p>
                      </div>
                      <div className="text-xs text-neutral-400">{selectedSection.summary}</div>
                    </div>
                    <div className="grid gap-3">
                      {slotSpecificAssets.length > 0 ? (
                        slotSpecificAssets.map((asset) => (
                          <button
                            key={asset.id}
                            type="button"
                            onClick={() => confirmSelection(selectedSection, asset)}
                            className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:border-white/30"
                          >
                            {asset.type === "video" ? (
                              <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
                                <video
                                  src={asset.src}
                                  poster={asset.poster}
                                  muted
                                  loop
                                  playsInline
                                  autoPlay
                                  className="h-full w-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full border border-white/30 bg-black/40 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/70">
                                  <Play size={12} />
                                  <span>{asset.label}</span>
                                </div>
                              </div>
                            ) : (
                              <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-white/10">
                                <NextImage src={asset.src} alt={asset.label} fill className="object-cover" />
                              </div>
                            )}
                            <div>
                              <p className="text-base font-semibold text-white">{asset.label}</p>
                              <p className="text-xs text-neutral-400">
                                {asset.type === "video" ? "Demo video" : "Reference image"}
                              </p>
                            </div>
                          </button>
                        ))
                      ) : (
                        <p className="text-sm text-neutral-500">
                          All remaining assets for this section have already been used.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
