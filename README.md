👑 ROYER GYM — Smart Gym Management & Automation Ecosystem

Unleash Your Strength — A complete, full-stack gym management, member engagement, and biometric access automation platform built for modern fitness centers.
🔗 Live Admin Demo: https://royergym-admin.vercel.app

🚀 Key Features Built So Far


1. 💻 Laptop Admin Command Center (royergym-admin)

• Command Center UI: Sleek Carbon Black & Neon Lime (#a3e635) dark-mode interface with left-sidebar navigation.
• Live Gym Crowd Meter: Real-time tracking of active members inside the gym.
• Temporary Biometric Grace Access: Allows gym owners to grant 3–7 days of temporary gate access to members facing temporary financial delays.
• Quick Member Registration: Instant onboarding with automated Biometric ID generation (BIO-XXXX) and batch assignment.
• One-Click Excel Export: Instant download of all member records in .xlsx format.
• Visual Analytics: Monthly revenue & attendance trend charts alongside a live check-in feed.

2. 📱 Member Mobile App (royergym-mobile)

• Brand Welcome Screen: Custom RoyerGym onboarding screen with instant navigation.
• Circular Live Crowd Gauge: Helps members check gym rush before leaving home.
• Digital Biometric / QR Pass: Quick check-in pass displaying active membership validity and batch details.
• Interactive Workout Logger & Rest Timer: Daily workout sets with a built-in digital rest countdown timer (01:15).
• Transformation & Profile Tracking: Progress comparison cards and streak counter (18 Days Streak 🔥).

3. ⚙️ Backend Automation Engine (RoyerGym-Phase1-Backend)

• Biometric Gate Control Webhook (/api/biometric/punch): Validates active membership or grace period in real time before unlocking the door.
• Automated Daily Cron Jobs: Scheduled daily checks for renewal reminders and workout motivation.
• Cloud PostgreSQL Database: Hosted on Supabase (Mumbai ap-south-1 region) powered by Prisma ORM.

🛠️ Tech Stack


Layer	Technologies
Admin Web App
	Next.js (App Router), React, TypeScript, Tailwind CSS
Member Mobile App
	React Native, Expo (SDK 52+), EAS Update
Backend API
	Node.js, Express.js, TypeScript, Node-Cron, XLSX
Database & ORM
	PostgreSQL (Supabase Cloud), Prisma ORM
Deployment
	Vercel (Web), Expo Cloud (Mobile Demo), GitHub


📂 Project Structure

Show Code
Download diagram SVG

🔜 Upcoming Roadmap

• [ ] Cloud deployment of Backend API on Render for 24/7 live sync with Vercel & Mobile App.
• [ ] Role-based Admin & Trainer authentication.
• [ ] Physical integration with eSSL Biometric + EM Door Lock hardware.
Developed by Tejas Wadikar
