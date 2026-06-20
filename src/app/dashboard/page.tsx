import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Trophy, Target, Heart } from "lucide-react"

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) return null

  const { data: profile } = await supabase
    .from("profiles")
    .select(`
      *,
      charities ( name )
    `)
    .eq("id", user.id)
    .single()

  const { data: scores } = await supabase
    .from("scores")
    .select("*")
    .eq("user_id", user.id)
    .order("score_date", { ascending: false })
    .limit(5)

  const { data: winnings } = await supabase
    .from("winnings")
    .select("*")
    .eq("user_id", user.id)

  const totalWinnings = winnings?.reduce((acc, curr) => acc + Number(curr.amount), 0) || 0

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-heading mb-2">Welcome back, {profile?.full_name?.split(' ')[0]}</h1>
        <p className="text-gray-400">Here's what's happening with your Digital Heroes account.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Subscription Status */}
        <Card className="border-primary/50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Trophy className="w-5 h-5 text-primary" />
              Subscription
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-heading mb-1 text-white capitalize">
              {profile?.subscription_status}
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Tier: <span className="capitalize text-white">{profile?.subscription_tier}</span>
            </p>
            {profile?.subscription_status !== 'active' ? (
              <Button asChild variant="primary" className="w-full">
                <Link href="/subscribe">Reactivate</Link>
              </Button>
            ) : (
              <Button asChild variant="outline" className="w-full">
                <Link href="/dashboard/settings">Manage Plan</Link>
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Charity Impact */}
        <Card className="border-secondary/50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent pointer-events-none" />
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Heart className="w-5 h-5 text-secondary" />
              Your Impact
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold font-heading mb-1 text-white line-clamp-1">
              {profile?.charities?.name || "No charity selected"}
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Donating <span className="text-white font-bold">{profile?.charity_percentage}%</span> of subscription
            </p>
            <Button asChild variant="secondary" className="w-full">
              <Link href="/dashboard/settings">Change Charity</Link>
            </Button>
          </CardContent>
        </Card>

        {/* Winnings */}
        <Card className="border-accent/50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent pointer-events-none" />
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Trophy className="w-5 h-5 text-accent" />
              Total Winnings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-heading mb-1 text-white">
              ₹{totalWinnings.toLocaleString()}
            </div>
            <p className="text-sm text-gray-400 mb-4">
              {winnings?.filter(w => w.status === 'pending').length} pending claims
            </p>
            <Button asChild variant="outline" className="w-full">
              <Link href="/dashboard/winnings">Claim Prizes</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Scores */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Active Scores for Next Draw</CardTitle>
            <p className="text-sm text-gray-400 mt-1">We keep your latest 5 scores active.</p>
          </div>
          <Button asChild variant="primary" size="sm">
            <Link href="/dashboard/scores">Add Score</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {scores && scores.length > 0 ? (
            <div className="flex flex-wrap gap-4">
              {scores.map((score, idx) => (
                <div key={score.id} className="glass-card flex flex-col items-center justify-center w-24 h-24 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="text-xs text-gray-400 mb-1">{new Date(score.score_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                  <span className="text-3xl font-bold font-heading text-gradient">{score.score_value}</span>
                </div>
              ))}
              {Array.from({ length: Math.max(0, 5 - scores.length) }).map((_, i) => (
                <div key={`empty-${i}`} className="border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center w-24 h-24 text-gray-600">
                  <Target className="w-6 h-6 mb-1 opacity-50" />
                  <span className="text-xs">Empty</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Target className="w-12 h-12 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">No scores added yet.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
