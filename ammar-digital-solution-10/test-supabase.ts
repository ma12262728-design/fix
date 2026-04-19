import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ppfbgytltcxljiufzgzh.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBwZmJneXRsdGN4bGppdWZ6Z3poIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1ODI4NDksImV4cCI6MjA5MjE1ODg0OX0.0_wIqeRObWZi57btg9pkdhn7XpPNXSH6AvLTHcD9Jzk';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testConnection() {
  console.log("Testing connection...");
  try {
    const { data, error } = await supabase
      .from('orders')
      .insert([
        {
          name: "Test System",
          email: "test@test.com",
          phone: "123",
          project_specs: "Testing",
          selected_services: [],
          created_at: new Date().toISOString()
        }
      ]);
    
    console.log("Error:", error);
    console.log("Data:", data);
  } catch(e: any) {
    console.log("Exception caught:", e.message);
  }
}

testConnection();
