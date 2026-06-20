import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default async function AdminCharitiesPage() {
  const supabase = await createClient()
  
  const { data: charities } = await supabase
    .from("charities")
    .select("*")
    .order("name")

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold font-heading">Charities Management</h1>
        <Button variant="primary">Add Charity</Button>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        {charities?.map((charity) => (
          <Card key={charity.id}>
            <CardContent className="p-6 flex gap-4">
              <div className="w-16 h-16 rounded-xl bg-white/10 border border-white/20 flex-shrink-0 flex items-center justify-center font-bold text-xl text-gray-400">
                {charity.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">{charity.name}</h3>
                <p className="text-sm text-gray-400 mb-2 line-clamp-2">{charity.description || "No description provided."}</p>
                <div className="text-sm">
                  <span className="text-gray-400">Total Raised:</span> <span className="font-bold text-success">₹{Number(charity.total_donations).toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {(!charities || charities.length === 0) && (
          <div className="col-span-2 text-center py-12 border border-dashed border-white/10 rounded-2xl text-gray-400">
            No charities found. Add one to get started.
          </div>
        )}
      </div>
    </div>
  )
}
