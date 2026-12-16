# Trackwise — Job Application Tracker

A beginner-friendly full-stack portfolio project built with React, Node.js, Express and MongoDB.

## Features
- Create, view, edit and delete job applications
- Track Applied, Interview, Selected and Rejected statuses
- Search by company or role and filter by status
- Record application deadlines and interview dates
- Dashboard statistics and application pipeline
- Upcoming interview list

## Requirements
- Node.js and npm
- MongoDB Community Server running locally

## Run on macOS

### 1. Start MongoDB
If MongoDB is installed as a Homebrew service:
```bash
brew services start mongodb-community
```
If that service name does not work on your installation, start MongoDB using the service name shown by:
```bash
brew services list
```

### 2. Start the backend
Open Terminal:
```bash
cd job-application-tracker/server
npm install
cp .env.example .env
npm run dev
```
The API runs at http://localhost:5001.

### 3. Start the frontend
Open a SECOND Terminal window:
```bash
cd job-application-tracker/client
npm install
npm run dev
```
Open the local URL printed by Vite, usually http://localhost:5173.

## Test it
1. Click **Add application**.
2. Enter a company and job title.
3. Save it.
4. Change the status to Interview and add an interview date.
5. Try search, status filters, edit and delete.

## Important limitations
This is a portfolio MVP, not a production service. It has no user login, email notifications, calendar integration or cloud deployment. Dates are stored and displayed; the app does not send reminder notifications. Do not enter sensitive personal information.

## Product-management portfolio evidence
Before claiming user research, interview real students and record anonymised findings. Include:
- Problem statement and target users
- Interview questions and actual findings
- Competitor comparison
- PRD and user stories
- Figma wireframes
- Feature prioritisation rationale
- Product metrics and what the dashboard measures
- Screenshots and a short demo video

Do not claim user testing, impact or outcomes that you have not actually measured.
