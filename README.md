# AtomQuest Hackathon 1.0 - In-House Goal Setting & Tracking Portal

## Overview
A modern, dynamic, and visually stunning Goal Setting & Tracking Portal built to eliminate manual tracking methods, enhance transparency, and foster alignment across the organization.

## Key Features Implemented

### Phase 1: Goal Creation & Approval (Must-Have)
- **Employee Portal**: Intuitive interface for defining Thrust Areas, Goal Titles, Unit of Measurement (UoM), Targets, and Weightages.
- **Validation Engine**: Strictly enforces 100% total weightage, minimum 10% per goal, and a maximum of 8 goals.
- **Manager Approval Workflow**: Managers can review submitted goals, approve them to lock further edits, or return them for rework.

### Phase 2: Achievement Tracking & Quarterly Check-ins (Must-Have)
- **Quarterly Check-ins**: Employees can log their achievements quarter-by-quarter.
- **Dynamic Scoring**: Progress is automatically calculated based on the selected UoM (Numeric, %, Zero, etc.).
- **Manager Check-ins**: Managers can view progress and add structured feedback comments.

### Premium UI & Aesthetics
- **Glassmorphism Design**: Frosted glass panels and modern UI components.
- **Dark Mode by Default**: Sleek `var(--bg-darker)` interface tailored for an enterprise environment.
- **Interactive Dashboards**: Real-time KPI and Area Charts built with Recharts.
- **Dynamic Role Switching**: Quick toggle between Employee, Manager, and Admin roles directly from the Topbar.

## Tech Stack
- **Frontend Framework**: React.js (Vite)
- **Routing**: React Router DOM
- **Styling**: Vanilla CSS with modern custom properties and flex/grid layouts.
- **Icons**: Lucide React
- **Charts**: Recharts
- **State Management**: React Context API

## How to Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

## Submission Deliverables
- **Live Demo URL**: http://localhost:5173
- **Roles Provided**: 
  - Employee: Alex Worker
  - Manager: Sarah Lead
  - Admin: Admin User
