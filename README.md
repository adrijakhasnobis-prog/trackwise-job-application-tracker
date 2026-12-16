# Trackwise – Job Application Tracker

## 1. Project Overview

Trackwise is a job application management platform designed to help students and fresh graduates organise, manage, and track their job search journey in one place.

## 2. Problem Statement

Students and fresh graduates apply to multiple companies through different platforms. They often struggle to remember application statuses, interview dates, deadlines, and follow-up actions.

Trackwise aims to solve this problem by providing a centralised dashboard to manage all job applications efficiently.

## 3. Target Users

- Final-year college students
- Recent graduates
- Job seekers applying to multiple companies

## 4. Product Goals

- Make job application tracking easier.
- Help users remember important dates.
- Provide a clear overview of job search progress.
- Help users understand their application outcomes.

## 5. Core Features

- Add job applications.
- Edit and delete applications.
- Track application statuses.
- Record interview dates.
- Record application deadlines.
- Search and filter applications.
- Display application statistics.

## 6. Functional Requirements

- Users can add company and job details.
- Users can update application statuses.
- Users can record interview and deadline dates.
- The dashboard displays application statistics.
- Users can search applications by company and role.

## 7. Success Metrics

- Number of applications added per user.
- Weekly active users.
- Percentage of applications with updated statuses.
- Percentage of users returning weekly.
- Number of users tracking interviews.

## 8. Future Improvements

- User authentication.
- Email and calendar reminders.
- Resume management.
- Job application recommendations.
- AI-powered job description matching.

## 9. Project Status

Currently under development.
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
