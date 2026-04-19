import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ppfbgytltcxljiufzgzh.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBwZmJneXRsdGN4bGppdWZ6Z3poIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1ODI4NDksImV4cCI6MjA5MjE1ODg0OX0.0_wIqeRObWZi57btg9pkdhn7XpPNXSH6AvLTHcD9Jzk';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function addOrderAndCheck() {
  console.log("Adding a new test order from ADA Frontdesk...");
  const { error: insertError } = await supabase
    .from('orders')
    .insert([
      {
        name: "ADA Admin Test",
        email: "test_order@ada.com",
        phone: "+9200000000",
        project_specs: "Testing frontend to dashboard transmission",
        selected_services: ['web-dev'],
        created_at: new Date().toISOString()
      }
    ]);
    
  if (insertError) {
     console.log("Insert failed:", insertError.message);
  } else {
     console.log("Insert succeeded.");
  }

  console.log("Logging in as Admin ripperwhite@yahoo.com...");
  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email: 'ripperwhite@yahoo.com',
    password: 'ammar0011'
  });

  if (authError) {
    console.log("Auth failed:", authError.message);
    return;
  }
  
  const { data: orders, error: ordersError } = await supabase
    .from('orders')
    .select('*');
    
  console.log("Orders count as admin after insert:", orders ? orders.length : 0);
}

addOrderAndCheck();
