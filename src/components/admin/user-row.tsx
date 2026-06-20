"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { updateUserAdmin, assignFakeWin } from "@/app/actions/admin"

export default function UserRow({ user }: { user: any }) {
  const [isEditing, setIsEditing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [fullName, setFullName] = useState(user.full_name || "")
  const [subStatus, setSubStatus] = useState(user.subscription_status || "inactive")
  const [subTier, setSubTier] = useState(user.subscription_tier || "none")
  const [isAdmin, setIsAdmin] = useState(user.is_admin || false)

  const handleSave = async () => {
    setIsLoading(true)
    const formData = new FormData()
    formData.append("userId", user.id)
    formData.append("fullName", fullName)
    formData.append("subscriptionStatus", subStatus)
    formData.append("subscriptionTier", subTier)
    formData.append("isAdmin", isAdmin ? "true" : "false")
    
    const response = await updateUserAdmin(formData)
    if (response?.error) {
      toast.error(response.error)
    } else {
      toast.success("User updated")
      setIsEditing(false)
    }
    setIsLoading(false)
  }

  const handleFakeWin = async () => {
    const confirmed = confirm(`Make ${user.full_name} a winner?`)
    if (confirmed) {
      setIsLoading(true)
      const res = await assignFakeWin(user.id)
      if (res?.error) toast.error(res.error)
      else toast.success("Fake win assigned!")
      setIsLoading(false)
    }
  }

  if (isEditing) {
    return (
      <tr className="border-b border-white/5 bg-white/5">
        <td className="p-4" colSpan={5}>
          <div className="grid grid-cols-2 gap-4 max-w-2xl">
            <div className="space-y-1">
              <Label>Full Name</Label>
              <Input value={fullName} onChange={e => setFullName(e.target.value)} className="bg-black border-white/10" />
            </div>
            <div className="space-y-1">
              <Label>Status</Label>
              <select 
                value={subStatus} 
                onChange={e => setSubStatus(e.target.value)}
                className="flex h-10 w-full rounded-md border border-white/10 bg-black px-3 py-2 text-sm text-white focus-visible:outline-none"
              >
                <option value="inactive">Inactive</option>
                <option value="active">Active</option>
              </select>
            </div>
            <div className="space-y-1">
              <Label>Tier</Label>
              <select 
                value={subTier} 
                onChange={e => setSubTier(e.target.value)}
                className="flex h-10 w-full rounded-md border border-white/10 bg-black px-3 py-2 text-sm text-white focus-visible:outline-none"
              >
                <option value="none">None</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
            <div className="space-y-1 flex items-center gap-2 mt-6">
              <input 
                type="checkbox" 
                id={`admin-${user.id}`} 
                checked={isAdmin} 
                onChange={e => setIsAdmin(e.target.checked)}
                className="w-4 h-4"
              />
              <Label htmlFor={`admin-${user.id}`}>Is Admin</Label>
            </div>
            <div className="col-span-2 flex gap-2 mt-4">
              <Button size="sm" onClick={handleSave} disabled={isLoading}>{isLoading ? "Saving..." : "Save"}</Button>
              <Button size="sm" variant="ghost" onClick={() => setIsEditing(false)} disabled={isLoading}>Cancel</Button>
            </div>
          </div>
        </td>
      </tr>
    )
  }

  return (
    <tr className="border-b border-white/5 hover:bg-white/5">
      <td className="p-4 font-medium">{user.full_name} {user.is_admin && <span className="ml-2 text-xs bg-primary/20 text-primary px-2 py-0.5 rounded">ADMIN</span>}</td>
      <td className="p-4 text-gray-400">{user.email}</td>
      <td className="p-4">
        <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${user.subscription_status === 'active' ? 'bg-success/20 text-success' : 'bg-gray-800 text-gray-400'}`}>
          {user.subscription_status}
        </span>
      </td>
      <td className="p-4 capitalize">{user.subscription_tier || 'None'}</td>
      <td className="p-4 flex gap-2">
        <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>Edit</Button>
        <Button size="sm" variant="secondary" onClick={handleFakeWin} disabled={isLoading}>Give Win</Button>
      </td>
    </tr>
  )
}
