import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, CreditCard, Shield } from "lucide-react"
import { ProfileForm, PasswordForm } from "@/components/settings/settings-forms"

export default async function SettingsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: profile } = await supabase
    .from("profiles")
    .select("*, charities(name)")
    .eq("id", user.id)
    .single()

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-heading mb-2">Account Settings</h1>
        <p className="text-gray-400">Manage your profile, subscription, and preferences.</p>
      </div>

      <div className="grid gap-6">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ProfileForm initialName={profile?.full_name || ""} email={user.email || ""} />
          </CardContent>
        </Card>

        {/* Subscription & Impact */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-secondary" />
              Subscription & Impact
            </CardTitle>
            <CardDescription>Manage your plan and charity selection</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl">
              <div>
                <div className="font-bold text-white mb-1">Current Plan: {profile?.subscription_tier?.toUpperCase() || 'NONE'}</div>
                <div className="text-sm text-gray-400">Status: <span className={profile?.subscription_status === 'active' ? 'text-green-400' : 'text-yellow-400'}>{profile?.subscription_status?.toUpperCase() || 'INACTIVE'}</span></div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl">
              <div>
                <div className="font-bold text-white mb-1">Supported Charity: {profile?.charities?.name || 'None'}</div>
                <div className="text-sm text-gray-400">Donation amount: {profile?.charity_percentage}% of subscription</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-accent" />
              Security
            </CardTitle>
          </CardHeader>
          <CardContent>
            <PasswordForm />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

