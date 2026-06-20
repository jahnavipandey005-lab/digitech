import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://gvhduvjhgoejunxrpqdt.supabase.co'
const SUPABASE_SERVICE_ROLE_KEY = 'sb_secret_BXS7k5CQ3G4RJsUdbg3Cvw_2s3rqYmK'

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

async function createAdmin() {
  // Create user
  console.log("Creating admin user...")
  const { data: user, error: userError } = await supabase.auth.admin.createUser({
    email: 'admin@digitalheroes.com',
    password: 'AdminPassword123!',
    email_confirm: true,
    user_metadata: { full_name: 'System Admin' }
  })

  if (userError) {
    if (userError.message.includes("already registered")) {
        console.log("User already exists, updating to admin...")
        const { data: existingUser } = await supabase.auth.admin.listUsers()
        const adminUser = existingUser.users.find(u => u.email === 'admin@digitalheroes.com')
        if (adminUser) {
            const { error: profileError } = await supabase.from('profiles').update({ role: 'admin' }).eq('id', adminUser.id)
            if (profileError) console.error("Error updating profile:", profileError)
            else console.log("Admin role granted to existing user.")
        }
        return
    }
    console.error("Error creating user:", userError)
    return
  }

  console.log("User created:", user.user.id)
  
  // Wait a second for trigger to create profile
  await new Promise(r => setTimeout(r, 1000))
  
  // Set role to admin
  const { error: profileError } = await supabase
    .from('profiles')
    .update({ role: 'admin' })
    .eq('id', user.user.id)

  if (profileError) {
    console.error("Error setting admin role:", profileError)
  } else {
    console.log("Admin successfully created and role assigned.")
  }
}

createAdmin()
