# SortNTrack (client)

Much household waste in Dhaka is not sorted. SortNTrack helps residents identify waste with AI,
book and pay for a recyclable pickup, and follow it until a collector completes it.

## Roles
Resident, Collector, Admin. Resident or Collector is chosen at sign up. Only an admin can make another admin.

## Features
Email and Google login, AI waste classifier, sorting guide, service search, filter, sort and pagination,
booking with SSLCommerz sandbox payment, SMS updates, role dashboards, admin tools

## Stack
Next.js (App Router), React, Tailwind CSS. API: Express and MongoDB (separate repo).

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env.local`
3. `npm run dev` (the API must be running)

## Live links
- Client: add link
- API: add link

## Demo logins
- Admin: add email and demo password
- Collector: `collector@sortntrack.test`
- Resident: `resident@sortntrack.test`

## Where the token is stored
In an `httpOnly` cookie set by the API. Next.js forwards `/api` to the API, so the cookie is first-party.

## Design decision
The frontend guard on `/dashboard` is only for user experience. Every permission is checked again on the server.
"# Web-sortNtrack" 
