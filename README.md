# Healthcare Clinic Web Application - Webapp Super Repo

**Student Name**: Kalana Warnakulasooriya 
**Student ID**: 241722058
**GCP Project ID**: healthcare-kalana 

## Overview
Next.js / React full-stack frontend application built with Tailwind CSS, Lucide Icons, and centralized API Client (`lib/api.ts`). Deployed as Serverless / PaaS (Google Cloud Run).

## Features
- Clinic Analytics Dashboard (Stats, System Status, Quick Actions)
- Patient Management with profile photo & medical report GCS upload support
- Doctor Directory & Availability Management (MongoDB backed)
- Appointment Booking & Status Tracking (Inter-service orchestration)

## Environment Setup
Set `NEXT_PUBLIC_GATEWAY_URL` in `.env.local` to point to the Spring Cloud API Gateway:
```env
NEXT_PUBLIC_GATEWAY_URL=http://localhost:8080
```

## Running the Application
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.
