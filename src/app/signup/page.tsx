import { createClient } from "@/lib/supabase/server"
import SignupForm from "./signup-form"

export default async function SignupPage() {
  const supabase = await createClient()
  
  // Fetch charities for the dropdown
  const { data: charities } = await supabase
    .from("charities")
    .select("id, name")
    .order("name")

  return (
    <main className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden py-12">
      {/* Background blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] -z-10" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent/20 blur-[120px] -z-10" />
      
      <SignupForm charities={charities || []} />
    </main>
  )
}
