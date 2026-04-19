import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ppfbgytltcxljiufzgzh.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBwZmJneXRsdGN4bGppdWZ6Z3poIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1ODI4NDksImV4cCI6MjA5MjE1ODg0OX0.0_wIqeRObWZi57btg9pkdhn7XpPNXSH6AvLTHcD9Jzk';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const randomOrders = [
  {
    name: "Ali Hassan",
    email: "ali.hassan.biz@gmail.com",
    phone: "03001234567",
    project_specs: "Complete E-commerce store for clothing brand. Need payment gateway integration.",
    selected_services: ["web-dev", "api-integ"],
    created_at: new Date('2025-03-10T10:00:00Z').toISOString() // ~1 year ago
  },
  {
    name: "Sarah Khan",
    email: "sarah.designs@outlook.com",
    phone: "03339876543",
    project_specs: "UI/UX Redesign for my portfolio website and branding consultation.",
    selected_services: ["ui-ux", "branding"],
    created_at: new Date('2025-07-22T14:30:00Z').toISOString() // Mid 2025
  },
  {
    name: "TechNova Solutions",
    email: "contact@technova.pk",
    phone: "03217654321",
    project_specs: "Migrating local servers to cloud infrastructure. High priority.",
    selected_services: ["cloud-arch"],
    created_at: new Date('2025-11-05T09:15:00Z').toISOString() // Late 2025
  },
  {
    name: "Zainab Ahmed",
    email: "zainab.bakes@yahoo.com",
    phone: "03450987123",
    project_specs: "Website for my home bakery. Needs an order tracking system.",
    selected_services: ["web-dev"],
    created_at: new Date('2026-01-18T16:45:00Z').toISOString() // Jan 2026
  },
  {
    name: "Omer Farooq",
    email: "omerf_99@hotmail.com",
    phone: "03112345678",
    project_specs: "Custom API development for mobile application backend.",
    selected_services: ["api-integ", "cloud-arch"],
    created_at: new Date('2026-02-14T11:20:00Z').toISOString() // Feb 2026
  },
  {
    name: "Global Logistics Co.",
    email: "info@global-logistics.com",
    phone: "03011112222",
    project_specs: "B2B portal and dashboard for managing freight shipments.",
    selected_services: ["web-dev", "ui-ux"],
    created_at: new Date('2026-03-02T13:00:00Z').toISOString() // Early Mar 2026
  },
  {
    name: "Bilal Tariq",
    email: "btariq.realestate@gmail.com",
    phone: "03323334444",
    project_specs: "Real estate property listing site with Google Maps API integration.",
    selected_services: ["web-dev", "api-integ"],
    created_at: new Date('2026-03-28T10:00:00Z').toISOString() // Late Mar 2026
  },
  {
    name: "Fatima Noor",
    email: "fatimanoor.art@gmail.com",
    phone: "03445556666",
    project_specs: "Digital art portfolio setup and personal branding.",
    selected_services: ["branding", "ui-ux"],
    created_at: new Date('2026-04-05T08:30:00Z').toISOString() // 5 April 2026
  },
  {
    name: "Apex Gaming & Tech",
    email: "support@apexgaming.net",
    phone: "03227778888",
    project_specs: "Gaming e-commerce store with custom theme and fast loading times.",
    selected_services: ["web-dev", "cloud-arch"],
    created_at: new Date('2026-04-10T19:45:00Z').toISOString() // 10 April 2026
  },
  {
    name: "Usman Ali",
    email: "usman.fitness20@gmail.com",
    phone: "03129990000",
    project_specs: "Gym management system and member subscription portal.",
    selected_services: ["web-dev", "api-integ", "branding"],
    created_at: new Date('2026-04-11T12:00:00Z').toISOString() // 11 April 2026
  }
];

const randomInquiries = [
  {
    name: "Hamza Raheel",
    email: "hamza.r@xyz.com",
    phone: "03001122334",
    message: "Hi, I wanted to inquire about your cloud hosting packages and setup time. We are a team of 15.",
    created_at: new Date('2025-09-12T09:00:00Z').toISOString() // Late 2025
  },
  {
    name: "Dr. Ayesha",
    email: "ayesha_clinic@health.pk",
    phone: "03332221111",
    message: "Can you design a clinic management software? Need to track patient histories and appointments.",
    created_at: new Date('2026-04-08T15:30:00Z').toISOString() // 8 April 2026
  }
];

async function addRandomData() {
  console.log("Inserting 10 random historical orders...");
  const { error: ordersError } = await supabase.from('orders').insert(randomOrders);
  
  if (ordersError) {
     console.log("Failed to insert random orders:", ordersError.message);
  } else {
     console.log("Successfully inserted 10 random historical orders!");
  }

  console.log("Inserting 2 random historical inquiries...");
  const { error: inqError } = await supabase.from('project_inquiries').insert(randomInquiries);
  
  if (inqError) {
     console.log("Failed to insert random inquiries:", inqError.message);
  } else {
     console.log("Successfully inserted 2 random historical inquiries!");
  }
}

addRandomData();
