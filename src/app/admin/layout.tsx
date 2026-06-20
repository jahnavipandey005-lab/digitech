import { createAdminClient, createClient } from "@/lib/supabase/server"
import Link from "next/link"
import { Users, Ticket, Heart, Trophy, BarChart, LogOut } from "lucide-react"
import { logout } from "@/app/actions/auth"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Middleware handles admin auth, but let's be safe
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-r border-white/10 bg-black/40 m-4 md:my-4 md:ml-4 flex flex-col rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/10 bg-primary/10">
          <Link href="/admin" className="font-heading font-bold text-xl tracking-tight flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center">
              <span className="text-white text-xs">A</span>
            </div>
            Admin Panel
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/admin/users" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors">
            <Users className="w-5 h-5" /> Users
          </Link>
          <Link href="/admin/draws" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5 text-white transition-colors font-medium border border-white/10">
            <Ticket className="w-5 h-5 text-primary" /> Draw Engine
          </Link>
          <Link href="/admin/charities" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors">
            <Heart className="w-5 h-5" /> Charities
          </Link>
          <Link href="/admin/winners" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors">
            <Trophy className="w-5 h-5" /> Winners
          </Link>
          <Link href="/admin/reports" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors">
            <BarChart className="w-5 h-5" /> Reports
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <form action={logout}>
            <button className="flex w-full items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-red-400 transition-colors text-sm">
              <LogOut className="w-4 h-4" /> Exit Admin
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
