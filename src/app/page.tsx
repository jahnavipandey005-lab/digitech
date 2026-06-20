"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import ParticlesBackground from "@/components/particles-background"
import Navbar from "@/components/navbar"
import { motion } from "framer-motion"
import { Target, Heart, Trophy, ArrowRight, Play } from "lucide-react"
import Link from "next/link"

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
}

export default function Home() {
  return (
    <main className="relative min-h-screen selection:bg-primary/30">
      <ParticlesBackground />
      <Navbar />
      
      {/* Dynamic Background Orbs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent/20 blur-[150px]" />
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-secondary/10 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 relative z-10">
        {/* HERO SECTION */}
        <motion.section 
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.2 } }
          }}
          className="text-center max-w-4xl mx-auto mt-16 md:mt-24"
        >
          <motion.div variants={FADE_UP} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-sm font-medium text-gray-300">Monthly Draw: ₹12.5 Lakh Prize Pool</span>
          </motion.div>
          
          <motion.h1 variants={FADE_UP} className="text-5xl md:text-7xl font-bold font-heading mb-6 leading-[1.1]">
            Turn Your Daily Routine Into <br />
            <span className="text-gradient">Global Good.</span>
          </motion.h1>
          
          <motion.p variants={FADE_UP} className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Subscribe, Score, and Support. Join the community where your monthly subscription funds life-changing charities and gives you a chance at massive jackpots.
          </motion.p>
          
          <motion.div variants={FADE_UP} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="lg" className="w-full sm:w-auto text-lg group" asChild>
              <Link href="/signup">
                Subscribe Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button variant="glass" size="lg" className="w-full sm:w-auto text-lg">
              <Play className="mr-2 w-5 h-5" />
              See How It Works
            </Button>
          </motion.div>

          {/* Stats Bar */}
          <motion.div variants={FADE_UP} className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-white/10">
            <div className="flex flex-col items-center">
              <span className="stats-number text-4xl text-white mb-2">₹42.8L</span>
              <span className="text-sm text-gray-400 uppercase tracking-wider">Raised for Charity</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="stats-number text-4xl text-white mb-2">12,450</span>
              <span className="text-sm text-gray-400 uppercase tracking-wider">Active Members</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="stats-number text-4xl text-white mb-2">85+</span>
              <span className="text-sm text-gray-400 uppercase tracking-wider">Lives Impacted</span>
            </div>
          </motion.div>
        </motion.section>

        {/* 3 STEP PROCESS */}
        <section className="mt-40">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">How it works</h2>
            <p className="text-gray-400 text-lg">Three simple steps to make a difference.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={FADE_UP}>
              <Card className="h-full group hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardContent className="p-8 relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 text-primary">
                    <Target className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold font-heading mb-3">1. Add Scores</h3>
                  <p className="text-gray-400">Log your daily scores (1-45). We keep your latest 5 active for the upcoming monthly draw.</p>
                </CardContent>
              </Card>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={FADE_UP} transition={{ delay: 0.2 }}>
              <Card className="h-full group hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardContent className="p-8 relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center mb-6 text-secondary">
                    <Heart className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold font-heading mb-3">2. Support</h3>
                  <p className="text-gray-400">A portion of your ₹499 monthly subscription goes directly to your selected charity.</p>
                </CardContent>
              </Card>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={FADE_UP} transition={{ delay: 0.4 }}>
              <Card className="h-full group hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardContent className="p-8 relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center mb-6 text-accent">
                    <Trophy className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold font-heading mb-3">3. Win Big</h3>
                  <p className="text-gray-400">Match 3, 4, or 5 numbers in our monthly algorithmic draw to win massive cash jackpots.</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* PRIZE POOL SECTION */}
        <section className="mt-40 mb-20">
          <Card className="overflow-hidden border-0 relative bg-transparent">
            {/* Inner background */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-secondary/20 backdrop-blur-3xl rounded-3xl" />
            
            <CardContent className="relative z-10 p-12 md:p-20 text-center">
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Current Prize Pool</h2>
              <p className="text-xl text-gray-300 mb-10">Next Draw: August 1st, 2026</p>
              
              <div className="amount text-7xl md:text-9xl text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)] mb-12">
                ₹12,50,000
              </div>
              
              <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto bg-black/20 p-4 rounded-2xl backdrop-blur-sm">
                <div>
                  <div className="text-gray-400 text-sm uppercase tracking-wider mb-1">5 Matches</div>
                  <div className="text-2xl font-bold text-gradient-warm">40%</div>
                </div>
                <div className="border-x border-white/10">
                  <div className="text-gray-400 text-sm uppercase tracking-wider mb-1">4 Matches</div>
                  <div className="text-2xl font-bold text-white">35%</div>
                </div>
                <div>
                  <div className="text-gray-400 text-sm uppercase tracking-wider mb-1">3 Matches</div>
                  <div className="text-2xl font-bold text-white">25%</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

      </div>
    </main>
  )
}
