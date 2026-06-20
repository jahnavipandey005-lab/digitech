import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trophy, Gift } from "lucide-react"

export default async function WinningsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: winnings } = await supabase
    .from("winnings")
    .select(`
      *,
      draws ( draw_date, winning_numbers )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  const totalWinnings = winnings?.reduce((acc, curr) => acc + Number(curr.amount), 0) || 0
  const pendingWinnings = winnings?.filter(w => w.status === 'pending').reduce((acc, curr) => acc + Number(curr.amount), 0) || 0

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-heading mb-2">Your Winnings</h1>
        <p className="text-gray-400">Track and claim your prizes from the daily draws.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-accent/50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent pointer-events-none" />
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Trophy className="w-5 h-5 text-accent" />
              Total Won All Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold font-heading text-white">
              ₹{totalWinnings.toLocaleString()}
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Gift className="w-5 h-5 text-primary" />
              Pending Claims
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div className="text-4xl font-bold font-heading text-white">
              ₹{pendingWinnings.toLocaleString()}
            </div>
            {pendingWinnings > 0 && (
              <Button variant="primary" size="lg">Claim All</Button>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Winning History</CardTitle>
          <CardDescription>Details of every prize you've won</CardDescription>
        </CardHeader>
        <CardContent>
          {winnings && winnings.length > 0 ? (
            <div className="space-y-4">
              {winnings.map((winning) => (
                <div key={winning.id} className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-white/5">
                  <div>
                    <div className="font-bold text-lg text-white mb-1">
                      ₹{Number(winning.amount).toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-400">
                      Draw Date: {new Date(winning.draws?.draw_date).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      winning.status === 'claimed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {winning.status.toUpperCase()}
                    </span>
                    {winning.status === 'pending' && (
                      <Button variant="outline" size="sm">Claim</Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400 border border-dashed border-white/10 rounded-xl">
              <Trophy className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>You haven't won any draws yet. Make sure your scores are active!</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
