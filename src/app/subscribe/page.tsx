import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { createCheckoutSession } from "@/app/actions/stripe"
import { Check } from "lucide-react"

export default function SubscribePage() {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[150px] -z-10" />
      <div className="absolute bottom-0 right-[-10%] w-[50%] h-[50%] rounded-full bg-accent/10 blur-[150px] -z-10" />

      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Choose Your Impact</h1>
        <p className="text-xl text-gray-400">Subscribe to participate in draws and support your selected charity.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Monthly Plan */}
        <Card className="relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
          <CardHeader className="pb-8">
            <CardTitle className="text-2xl font-bold font-heading">Monthly Impact</CardTitle>
            <div className="flex items-baseline mt-4">
              <span className="text-5xl font-bold font-heading tracking-tight">₹499</span>
              <span className="text-gray-400 ml-2">/month</span>
            </div>
            <p className="text-gray-400 mt-4">For the everyday hero.</p>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-success" />
                <span>10% goes to your selected charity</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-success" />
                <span>Entry to monthly ₹12.5L draw</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-success" />
                <span>Submit up to 5 scores</span>
              </li>
            </ul>
            <div className="space-y-3">
              <form action={createCheckoutSession}>
                <input type="hidden" name="tier" value="demo" />
                <Button variant="outline" className="w-full text-lg h-12" type="submit">
                  Continue with Demo (Free)
                </Button>
              </form>
              <form action={createCheckoutSession}>
                <input type="hidden" name="tier" value="pay_50_rupee" />
                <Button variant="primary" className="w-full text-lg h-12" type="submit">
                  Pay ₹50 to Start
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>

        {/* Yearly Plan */}
        <Card className="relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 border-primary/50">
          <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
            SAVE 16%
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="pb-8 relative z-10">
            <CardTitle className="text-2xl font-bold font-heading">Yearly Hero</CardTitle>
            <div className="flex items-baseline mt-4">
              <span className="text-5xl font-bold font-heading tracking-tight">₹4990</span>
              <span className="text-gray-400 ml-2">/year</span>
            </div>
            <p className="text-gray-400 mt-4">Maximize your impact and savings.</p>
          </CardHeader>
          <CardContent className="relative z-10">
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-success" />
                <span>Customizable charity donation %</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-success" />
                <span>Priority entry to monthly ₹12.5L draw</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-success" />
                <span>Submit up to 5 scores</span>
              </li>
            </ul>
            <div className="space-y-3">
              <form action={createCheckoutSession}>
                <input type="hidden" name="tier" value="demo" />
                <Button variant="outline" className="w-full text-lg h-12" type="submit">
                  Continue with Demo (Free)
                </Button>
              </form>
              <form action={createCheckoutSession}>
                <input type="hidden" name="tier" value="pay_50_rupee" />
                <Button variant="primary" className="w-full text-lg h-12 shadow-[0_0_20px_rgba(99,102,241,0.4)]" type="submit">
                  Pay ₹50 to Start
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

