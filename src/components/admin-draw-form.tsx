"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { simulateDraw } from "@/app/actions/draws"
import { toast } from "sonner"

export default function AdminDrawForm() {
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    const formData = new FormData(e.currentTarget)
    
    try {
      const result = await simulateDraw(formData)
      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success("Draw simulated successfully")
        ;(e.target as HTMLFormElement).reset()
      }
    } catch (err) {
      toast.error("An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="drawType">Algorithm Strategy</Label>
        <select 
          id="drawType" 
          name="drawType" 
          required
          className="flex h-11 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent transition-all"
        >
          <option value="algorithmic" className="text-black">Algorithmic (Frequency Weighted)</option>
          <option value="random" className="text-black">Pure Random</option>
        </select>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="jackpotAmount">Total Jackpot Amount (₹)</Label>
        <Input 
          id="jackpotAmount" 
          name="jackpotAmount" 
          type="number" 
          required 
          defaultValue={1250000}
        />
        <p className="text-xs text-gray-400">Default: 12.5 Lakhs</p>
      </div>
      
      <Button variant="primary" type="submit" disabled={isLoading} className="w-full">
        {isLoading ? "Simulating..." : "Run Simulation"}
      </Button>
    </form>
  )
}
