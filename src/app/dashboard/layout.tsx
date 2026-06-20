import { createClient } from "@/lib/supabase/server"
import Link from "next/link"
import { Target, Home, Settings, Trophy, LogOut } from "lucide-react"
import { logout } from "@/app/actions/auth"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) return null

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, avatar_url, subscription_status")
    .eq("id", user.id)
    .single()

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-r border-white/10 glass-card m-4 md:my-4 md:ml-4 flex flex-col">
        <div className="p-6 border-b border-white/10">
          <Link href="/dashboard" className="font-heading font-bold text-xl tracking-tight flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center">
              <span className="text-white text-xs">DH</span>
            </div>
            DigitalHeroes
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors">
            <Home className="w-5 h-5" /> Overview
          </Link>
          <Link href="/dashboard/scores" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors">
            <Target className="w-5 h-5" /> My Scores
          </Link>
          <Link href="/dashboard/winnings" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors">
            <Trophy className="w-5 h-5" /> Winnings
          </Link>
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors">
            <Settings className="w-5 h-5" /> Settings
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold">
              {profile?.full_name?.charAt(0) || "U"}
            </div>
            <div>
              <div className="text-sm font-medium">{profile?.full_name}</div>
              <div className="text-xs text-success">{profile?.subscription_status === 'active' ? 'Active Member' : 'Inactive'}</div>
            </div>
          </div>
          <form action={logout}>
            <button className="flex w-full items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-red-400 transition-colors text-sm">
              <LogOut className="w-4 h-4" /> Sign out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
