"use server"

import { stripe } from "@/lib/stripe"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export async function createCheckoutSession(formData: FormData) {
  const tier = formData.get("tier") as string
  
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user || !user.email) {
    redirect("/login")
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("charity_id, charity_percentage")
    .eq("id", user.id)
    .single()

  if (tier === "demo") {
    const { createAdminClient } = await import("@/lib/supabase/server")
    const adminSupabase = await createAdminClient()
    
    await adminSupabase.from("profiles").update({
      subscription_status: 'active',
      subscription_tier: 'demo',
    }).eq("id", user.id)

    await new Promise(r => setTimeout(r, 1000))
    redirect("/dashboard")
  }

  // Ensure Stripe secret is set, otherwise default to demo
  if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY === "your_stripe_secret_key") {
    const { createAdminClient } = await import("@/lib/supabase/server")
    const adminSupabase = await createAdminClient()
    
    await adminSupabase.from("profiles").update({
      subscription_status: 'active',
      subscription_tier: 'paid_1_rupee',
    }).eq("id", user.id)

    await new Promise(r => setTimeout(r, 1000))
    redirect("/dashboard")
  }

  let sessionUrl = "";
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      billing_address_collection: "auto",
      customer_email: user.email,
      line_items: [
        {
          price_data: {
            currency: 'inr',
            product_data: {
              name: 'Digital Heroes - ₹50 Start',
              description: 'Start your subscription journey with a ₹50 validation charge.',
            },
            unit_amount: 5000, // 5000 paise = 50 INR (Stripe India minimum is ~₹42)
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/subscribe`,
      metadata: {
        userId: user.id,
        tier: "paid_50_rupee",
        charityId: profile?.charity_id || "",
        charityPercentage: profile?.charity_percentage?.toString() || "10",
      },
    })
    sessionUrl = session.url || "";
  } catch (error: any) {
    console.error("Stripe Checkout Error:", error);
    throw new Error(error.message); // This will show up in server logs
  }

  if (sessionUrl) {
    redirect(sessionUrl)
  }
}

