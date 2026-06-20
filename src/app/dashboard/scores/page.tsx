import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import ScoreForm from "@/components/score-form"
import ScoreList from "@/components/score-list"

export default async function ScoresPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: scores } = await supabase
    .from("scores")
    .select("*")
    .eq("user_id", user.id)
    .order("score_date", { ascending: false })

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-heading mb-2">Score Management</h1>
        <p className="text-gray-400">Log your daily scores. We automatically keep your latest 5 active for the next draw.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add New Score</CardTitle>
          <CardDescription>Select a number between 1 and 45 and the date of your game.</CardDescription>
        </CardHeader>
        <CardContent>
          <ScoreForm />
        </CardContent>
      </Card>

      <ScoreList scores={scores || []} />
    </div>
  )
}
