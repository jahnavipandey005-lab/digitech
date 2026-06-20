import { createClient } from "@/lib/supabase/server"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

export default async function AdminWinnersPage() {
  const supabase = await createClient()
  
  const { data: winnings } = await supabase
    .from("winnings")
    .select(`
      id, amount, match_type, status,
      profiles ( full_name, email ),
      draws ( draw_date )
    `)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold font-heading">Winner Verification & Payouts</h1>
      
      <Card>
        <CardContent className="p-0">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-gray-400 text-sm">
                <th className="p-4 font-medium">User</th>
                <th className="p-4 font-medium">Draw Date</th>
                <th className="p-4 font-medium">Matches</th>
                <th className="p-4 font-medium">Amount</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {winnings?.map((win) => (
                <tr key={win.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="p-4">
                    <div className="font-medium">{(win.profiles as any)?.full_name}</div>
                    <div className="text-xs text-gray-400">{(win.profiles as any)?.email}</div>
                  </td>
                  <td className="p-4 text-gray-400">{new Date((win.draws as any)?.draw_date || new Date()).toLocaleDateString()}</td>
                  <td className="p-4 text-white font-bold">{win.match_type}</td>
                  <td className="p-4 font-bold text-success">₹{Number(win.amount).toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${win.status === 'paid' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'}`}>
                      {win.status}
                    </span>
                  </td>
                  <td className="p-4">
                    {win.status === 'pending' && (
                      <Button size="sm" variant="outline" className="text-xs h-8">
                        <CheckCircle className="w-3 h-3 mr-1" /> Mark Paid
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
              {(!winnings || winnings.length === 0) && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-400">No winnings recorded yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
