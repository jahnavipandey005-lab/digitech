import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { publishDraw } from "@/app/actions/draws"
import AdminDrawForm from "@/components/admin-draw-form"
import { revalidatePath } from "next/cache"
import { Ticket, Trophy, CheckCircle, Clock } from "lucide-react"

export default async function AdminDrawsPage() {
  const supabase = await createClient()

  const { data: draws } = await supabase
    .from("draws")
    .select("*")
    .order("created_at", { ascending: false })

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-heading mb-2">Draw Engine Management</h1>
        <p className="text-gray-400">Simulate and publish monthly draws.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Run New Draw</CardTitle>
            <CardDescription>Simulate a draw before publishing to users.</CardDescription>
          </CardHeader>
          <CardContent>
            <AdminDrawForm />
          </CardContent>
        </Card>

        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-bold font-heading">Recent Draws</h2>
          
          {draws?.map((draw) => (
            <Card key={draw.id} className={draw.status === 'published' ? 'border-success/50' : 'border-warning/50'}>
              <CardContent className="p-6 flex flex-col md:flex-row gap-6 items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${draw.status === 'published' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'}`}>
                      {draw.status}
                    </span>
                    <span className="text-sm text-gray-400">
                      {new Date(draw.draw_date).toLocaleDateString()} • {draw.draw_type}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-4">
                    {draw.winning_numbers?.map((n: number, i: number) => (
                      <div key={i} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold font-heading border border-white/20">
                        {n}
                      </div>
                    ))}
                  </div>
                  
                  <div className="text-sm">
                    <span className="text-gray-400">Jackpot:</span> <span className="font-bold">₹{Number(draw.jackpot_amount).toLocaleString()}</span>
                  </div>
                </div>
                
                {draw.status === 'simulated' && (
                  <form action={async () => {
                    "use server"
                    await publishDraw(draw.id)
                  }}>
                    <Button variant="primary" type="submit" className="bg-green-600 hover:bg-green-700 whitespace-nowrap">
                      Publish Draw
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          ))}
          
          {(!draws || draws.length === 0) && (
            <div className="text-center py-12 border border-dashed border-white/10 rounded-2xl text-gray-500">
              <Ticket className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No draws have been run yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
