"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export function ProfileForm({ initialName, email }: { initialName: string, email: string }) {
  const [name, setName] = useState(initialName || "")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleSave = async () => {
    setIsLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      const { error } = await supabase.from('profiles').update({ full_name: name }).eq('id', user.id)
      if (error) toast.error("Failed to update name")
      else {
        toast.success("Profile updated successfully!")
        router.refresh()
      }
    }
    setIsLoading(false)
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input 
            id="name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="Your full name" 
            className="bg-white/5 border-white/10"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input 
            id="email" 
            value={email} 
            disabled
            className="bg-white/5 border-white/10 opacity-50 cursor-not-allowed"
          />
        </div>
      </div>
      <Button onClick={handleSave} disabled={isLoading || name === initialName} variant="primary">
        {isLoading ? "Saving..." : "Save Changes"}
      </Button>
    </div>
  )
}

export function PasswordForm() {
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const supabase = createClient()

  const handlePasswordChange = async () => {
    if (password !== confirmPassword) {
      toast.error("Passwords do not match!")
      return
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.")
      return
    }
    setIsLoading(true)
    const { error } = await supabase.auth.updateUser({ password })
    if (error) {
      toast.error(error.message)
    } else {
      toast.success("Password updated successfully!")
      setPassword("")
      setConfirmPassword("")
    }
    setIsLoading(false)
  }

  return (
    <div className="space-y-4 max-w-sm">
      <div className="space-y-2">
        <Label htmlFor="new-password">New Password</Label>
        <Input 
          id="new-password" 
          type="password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          placeholder="Enter new password" 
          className="bg-white/5 border-white/10"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="confirm-password">Confirm Password</Label>
        <Input 
          id="confirm-password" 
          type="password" 
          value={confirmPassword} 
          onChange={(e) => setConfirmPassword(e.target.value)} 
          placeholder="Confirm new password" 
          className="bg-white/5 border-white/10"
        />
      </div>
      <Button onClick={handlePasswordChange} disabled={isLoading || !password} variant="outline" className="w-full">
        {isLoading ? "Updating..." : "Update Password"}
      </Button>
    </div>
  )
}
