"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { signup } from "@/app/actions/auth"
import Link from "next/link"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

export default function SignupForm({ charities }: { charities: any[] }) {
  const [isLoading, setIsLoading] = useState(false)
  const [percentage, setPercentage] = useState(10)

  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    const formData = new FormData(e.currentTarget)
    formData.append("charityPercentage", percentage.toString())
    
    try {
      const response = await signup(formData)
      if (response?.error) {
        toast.error(response.error)
        setIsLoading(false)
      } else if (response?.success) {
        toast.success("Please check your email to confirm your account!")
        // Or if you disable email confirmation in Supabase, you can redirect directly:
        // router.push("/subscribe")
        // For now, redirect to login page where they can enter credentials after confirming.
        router.push("/login")
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.")
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1 text-center pb-6">
        <div className="w-12 h-12 rounded-full bg-gradient-primary mx-auto flex items-center justify-center mb-4 shadow-[0_0_15px_rgba(99,102,241,0.5)]">
          <span className="text-white text-sm font-bold">DH</span>
        </div>
        <CardTitle className="text-3xl font-bold font-heading">Create an account</CardTitle>
        <CardDescription>Join Digital Heroes and start making an impact</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input id="fullName" name="fullName" placeholder="John Doe" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="m@example.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" required minLength={6} />
          </div>
          
          <div className="space-y-2 pt-2 border-t border-white/10">
            <Label htmlFor="charityId">Select a Charity</Label>
            <select 
              id="charityId" 
              name="charityId" 
              required
              defaultValue=""
              className="flex h-11 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent transition-all"
            >
              <option value="" disabled className="text-black">Choose a charity...</option>
              {charities.map((charity) => (
                <option key={charity.id} value={charity.id} className="text-black">
                  {charity.name}
                </option>
              ))}
              {charities.length === 0 && (
                <option value="temp-id" className="text-black">No charities available (Demo)</option>
              )}
            </select>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label>Donation Percentage</Label>
              <span className="font-bold text-primary">{percentage}%</span>
            </div>
            <input 
              type="range" 
              min="10" 
              max="100" 
              step="10"
              value={percentage}
              onChange={(e) => setPercentage(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <p className="text-xs text-gray-400">
              {percentage}% of your subscription will go to your selected charity.
            </p>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <Button variant="primary" className="w-full" type="submit" disabled={isLoading}>
            {isLoading ? "Creating account..." : "Sign up"}
          </Button>
          <div className="text-sm text-center text-gray-400">
            Already have an account?{" "}
            <Link href="/login" className="text-white hover:underline font-medium">
              Sign in
            </Link>
          </div>
        </CardFooter>
      </form>
    </Card>
  )
}
