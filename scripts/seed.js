import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

// Load environment variables
dotenv.config({ path: '.env.local' })

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

async function seed() {
  console.log('Seeding database...')

  const { data, error } = await supabase.from('notes').insert([
    { title: 'Today I created a Supabase project.' },
    { title: 'I added some data and queried it from Next.js.' },
    { title: 'It was awesome!' }
  ])

  if (error) {
    console.error('Error seeding:', error)
    process.exit(1)
  }

  console.log('Seed completed:', data)
}

seed()