# Lung Cancer Care Assistant

A comprehensive medical tracking application for lung cancer patients and their doctors.

## Features

### For Patients
- **Medication Tracking**: Log medications with reminders and adherence tracking
- **Symptom Logger**: Track breathlessness, fatigue, and nausea with severity alerts
- **Diet Suggestions**: Personalized dietary recommendations based on symptoms
- **Real-time Alerts**: High severity warnings for immediate doctor consultation

### For Doctors
- **Patient Management**: View all assigned patients in one dashboard
- **Analytics Dashboard**: Symptom trends with interactive charts (Recharts)
- **Medication Adherence**: Track patient compliance with prescribed medications
- **Detailed Reports**: Comprehensive patient history and treatment progress

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Charts**: Recharts
- **Icons**: Lucide React
- **Routing**: React Router v6
- **Date Handling**: date-fns

## Setup Instructions

### 1. Database Setup

Go to your Supabase Dashboard → SQL Editor and run the database schema:

```sql
-- Run the SQL schema provided in the project documentation
-- This creates tables: profiles, patient_details, medications, medication_logs, symptoms, diet_logs
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Get these values from: Supabase Dashboard → Settings → API

### 3. Install Dependencies

```bash
npm install
```

### 4. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Usage

### First Time Setup

1. **Sign Up**: Create an account and select your role (Patient or Doctor)
2. **Patient Setup**: After signup, patients can start logging medications and symptoms
3. **Doctor Assignment**: Doctors can view patients assigned to them in the database

### Patient Workflow

1. Log in to access the Patient Dashboard
2. Track medications by clicking "Take Medicine"
3. Log daily symptoms using the slider inputs (0-5 scale)
4. View personalized diet suggestions based on current symptoms
5. Receive alerts for high severity symptoms (≥4)

### Doctor Workflow

1. Log in to access the Doctor Dashboard
2. View list of assigned patients
3. Click "View Report" to see detailed patient analytics
4. Review symptom trends over the last 7 days
5. Monitor medication adherence rates

## Project Structure

```
src/
├── components/
│   ├── DietSuggestion.jsx     # Personalized diet recommendations
│   ├── PatientReport.jsx      # Doctor's patient analytics view
│   └── SymptomLogger.jsx      # Symptom tracking form
├── pages/
│   ├── Login.jsx              # Login page
│   ├── Signup.jsx             # Registration page
│   ├── PatientDashboard.jsx   # Patient main dashboard
│   └── DoctorDashboard.jsx    # Doctor main dashboard
├── AuthContext.jsx            # Authentication state management
├── ProtectedRoute.jsx         # Route protection component
├── supabaseClient.js          # Supabase configuration
├── App.jsx                    # Main app component
├── main.jsx                   # App entry point
└── index.css                  # Global styles
```

## Key Features Implementation

### Role-Based Access Control (RBAC)
- Automatic routing based on user role (patient/doctor)
- Protected routes prevent unauthorized access
- Profile data fetched from Supabase on login

### Real-Time Data
- All data fetched directly from Supabase
- No mock or static data
- Instant updates on all CRUD operations

### Smart Alerts
- High severity detection (symptoms ≥4)
- Visual warnings for patients
- Dietary adjustments based on nausea levels

### Analytics
- 7-day symptom trend visualization
- Medication adherence calculations
- Interactive charts with Recharts

## Design Philosophy

- **Medical Professional Aesthetic**: Clean whites, slate grays, primary teal (#0ea5e9)
- **Accessibility**: Clear typography, high contrast, intuitive navigation
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **User Experience**: Minimal clicks, clear feedback, helpful error messages

## Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

## Troubleshooting

### "Missing Supabase environment variables"
- Ensure `.env` file exists with correct values
- Restart dev server after creating `.env`

### "Failed to fetch data"
- Check Supabase connection
- Verify Row Level Security (RLS) policies are correctly set
- Ensure tables exist in Supabase

### "Cannot read properties of null"
- User may not have a profile entry
- Check that profile was created during signup
- Verify foreign key relationships in database

## License

MIT

## Support

For issues or questions, please contact your development team.
