"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { addScore } from "@/app/actions/scores"
import { toast } from "sonner"

export default function ScoreForm() {
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    const formData = new FormData(e.currentTarget)
    
    try {
      const result = await addScore(formData)
      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success("Score added successfully!")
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
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="scoreValue">Score (1-45)</Label>
          <select 
            id="scoreValue" 
            name="scoreValue" 
            required
            defaultValue=""
            className="flex h-11 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent transition-all"
          >
            <option value="" disabled className="text-black">Select a number</option>
            {Array.from({ length: 45 }, (_, i) => i + 1).map(num => (
              <option key={num} value={num} className="text-black">{num}</option>
            ))}
          </select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="scoreDate">Date</Label>
          <Input 
            id="scoreDate" 
            name="scoreDate" 
            type="date" 
            required 
            max={new Date().toISOString().split('T')[0]} // Cannot be in the future
            className="[&::-webkit-calendar-picker-indicator]:filter-[invert(1)]"
          />
        </div>
      </div>
      
      <Button variant="primary" type="submit" disabled={isLoading} className="w-full">
        {isLoading ? "Adding..." : "Log Score"}
      </Button>
    </form>
  )
}
