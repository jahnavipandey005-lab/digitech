import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import UserRow from "@/components/admin/user-row"

export default async function AdminUsersPage() {
  const supabase = await createClient()
  
  const { data: users } = await supabase
    .from("profiles")
    .select("id, full_name, email, subscription_status, subscription_tier, is_admin")
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold font-heading">User Management</h1>
      
      <Card>
        <CardContent className="p-0">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-gray-400 text-sm">
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Email</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Tier</th>
                <th className="p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users?.map((user) => (
                <UserRow key={user.id} user={user} />
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}

