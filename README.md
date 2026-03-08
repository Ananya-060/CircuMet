<<<<<<< HEAD
# Circumet
An AI-powered Life Cycle Assessment (LCA) platform for the metals industry. Instantly scores Carbon Footprint & Circularity for production batches, checks EU CBAM & ESG compliance, and generates Digital Material Passports.


## Overview
Circumet is a specialized sustainability and green tech platform designed for the metals industry. It provides the only platform that simultaneously scores Carbon Footprint and Circularity for metal production batches in under 5 minutes, replacing traditional software that costs thousands of dollars and takes weeks to use. 

## Problem Statement
The metals industry is currently "flying blind." Current sustainability tools are designed for scientists, not engineers making minute-by-minute production decisions. Linear LCA Models are obsolete, focusing only on carbon without considering closed-loop circularity. Data is fragmented, leaving engineers to spend 80% of their time hunting for supply chain data. Furthermore, existing tools are incredibly expensive ($15k+/yr) and require specialized degrees to operate.

## Solution
Circumet provides a new paradigm for sustainable metallurgy. It introduces a Smart AI Data Input system that securely fills data gaps using IEA 2024 regional averages when tracking is missing. Its Dual Score Engine simultaneously calculates precise carbon footprint (kg CO₂e) and an aggregated structural circularity score. 

## Features
- **Smart AI Data Input**: Fills supply chain data gaps automatically using regional averages.
- **Dual Score Engine**: Calculates carbon footprint AND circularity score simultaneously.
- **Regulation Compliance**: Instant automated checks against EU CBAM, India BEE ESG, and EU Ecodesign mandates.
- **Industry Benchmarking**: Compare specific alloy batches against precise global industry averages in real-time.
- **Integrated AI Chatbot**: An on-site assistant to streamline the assessment process. 

## Technologies Used
- React / Next.js
- Tailwind CSS
- TypeScript
- Framer Motion (Animations)
- Chart.js & Recharts (Data Visualization)
- Lucide React (Icons)
- Supabase (Backend/Database)
- Clerk (Authentication)

## Installation
1. Clone the repository
git clone https://github.com/username/Circumet--main.git

2. Go to the project folder
cd Circumet--main

3. Install dependencies
npm install

4. Configure Environment Variables
To run this project, you need to set up your environment variables. 

- Copy the `.env.example` file (which contains the template for Clerk and Supabase keys) and rename the copy to `.env.local`.
- Open `.env.local` and add your actual **Clerk** and **Supabase** API keys.

```bash
cp .env.example .env.local
```

5. Run the project
npm run dev

## Usage
1. Open your browser and navigate to `http://localhost:3000`.
2. Click on the "Run Assessment" button from the landing page.
3. Input your batch metrics to instantly receive your dual-metric Life Cycle Assessment, evaluating both your Carbon Footprint and Circularity.
4. Interact with the chat assistant at the bottom of the screen for guided help.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
## Future Improvements
- Expanded supply chain database integrations for more exact tracking.
- More granular reporting exports tailored to specific international green regulations.
- Team collaboration features for sharing LCA results across engineering teams.

=======
# CircuMet
An AI-powered Life Cycle Assessment (LCA) platform for the metals industry. Instantly scores Carbon Footprint &amp; Circularity for production batches, checks EU CBAM &amp; ESG compliance, and generates Digital Material Passports.
>>>>>>> d8d0d2e475b273812ede0e1671e3f4c0f0330f21
