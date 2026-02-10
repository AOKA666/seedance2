"use client"

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-neutral-500">
          All outputs shown are pre-generated using official Seedance 2.0 demo inputs. No real-time generation occurs on this page.
        </p>
        <p className="text-xs text-neutral-600 flex-shrink-0">
          &copy; {new Date().getFullYear()} Seedance 2.0 Demo
        </p>
      </div>
    </footer>
  )
}
