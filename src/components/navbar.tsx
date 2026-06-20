"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export default function Navbar() {
  const pathname = usePathname()
  
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto glass-card px-6 py-3 flex items-center justify-between">
        <Link href="/" className="font-heading font-bold text-2xl tracking-tight flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)]">
            <span className="text-white text-xs">DH</span>
          </div>
          Digital<span className="text-gray-400 font-medium">Heroes</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/charities" className="text-gray-300 hover:text-white transition-colors">Charities</Link>
          <Link href="/draws" className="text-gray-300 hover:text-white transition-colors">Past Draws</Link>
          <Link href="/about" className="text-gray-300 hover:text-white transition-colors">How it Works</Link>
        </div>
        
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild className="hidden sm:inline-flex">
            <Link href="/login">Log in</Link>
          </Button>
          <Button variant="primary" asChild>
            <Link href="/signup">Join Now</Link>
          </Button>
        </div>
      </div>
    </motion.nav>
  )
}
