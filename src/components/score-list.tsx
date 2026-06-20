"use client"

import { Button } from "@/components/ui/button"
import { deleteScore } from "@/app/actions/scores"
import { Trash2 } from "lucide-react"
import { toast } from "sonner"
import { useState } from "react"

export default function ScoreList({ scores }: { scores: any[] }) {
  const [isDeleting, setIsDeleting] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    setIsDeleting(id)
    try {
      const result = await deleteScore(id)
      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success("Score deleted")
      }
    } catch {
      toast.error("Failed to delete score")
    } finally {
      setIsDeleting(null)
    }
  }

  if (!scores || scores.length === 0) {
    return (
      <div className="text-center py-12 border border-dashed border-white/10 rounded-2xl">
        <p className="text-gray-400">No scores logged yet. Start playing!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4 mt-6">
      <h3 className="text-lg font-bold font-heading mb-4">Your Active Scores (Latest 5)</h3>
      {scores.map((score) => (
        <div key={score.id} className="glass-card p-4 flex items-center justify-between group">
          <div>
            <div className="text-2xl font-bold text-gradient">{score.score_value}</div>
            <div className="text-sm text-gray-400">{new Date(score.score_date).toISOString().split('T')[0]}</div>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => handleDelete(score.id)}
            disabled={isDeleting === score.id}
            className="text-red-400 hover:text-red-300 hover:bg-red-400/10 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash2 className="w-5 h-5" />
          </Button>
        </div>
      ))}
    </div>
  )
}
