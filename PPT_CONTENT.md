# Lung Cancer Care Assistant - PPT Content

---

## Slide 1: Title Slide

**Title:** Lung Cancer Care Assistant  
**Subtitle:** A Comprehensive Medical Tracking Application for Lung Cancer Patients and Healthcare Providers

**Presented By:** [Your Name/Team Name]  
**Date:** January 2026  
**Technology Stack:** React + Vite + Supabase + Tailwind CSS

---

## Slide 2: Abstract/Introduction

### Overview
The Lung Cancer Care Assistant is a web-based healthcare management system designed to bridge the communication gap between lung cancer patients and their doctors. The application provides real-time symptom tracking, medication adherence monitoring, and comprehensive analytics to improve patient outcomes and treatment effectiveness.

### Problem Statement
- Lung cancer patients often struggle to track daily symptoms and medication schedules
- Doctors lack real-time visibility into patient conditions between appointments
- Manual tracking methods are unreliable and difficult to analyze
- Communication gaps lead to delayed interventions for severe symptoms

### Solution
A dual-interface application that empowers patients to log symptoms and medications while providing doctors with actionable analytics and trend visualization for better clinical decision-making.

### Key Objectives
1. Enable patients to track medications, symptoms, and receive dietary recommendations
2. Provide doctors with comprehensive patient analytics and adherence monitoring
3. Implement real-time alerts for high-severity symptoms
4. Create an intuitive, accessible interface for both user types
5. Ensure data security and privacy through role-based access control

---

## Slide 3: Existing System

### Traditional Approach
**Manual Paper-Based Tracking:**
- Patients use physical diaries or notebooks to record symptoms
- Medication schedules written on paper or sticky notes
- Doctor consultations rely on patient memory and incomplete records

### Limitations of Existing Systems

1. **Data Inconsistency**
   - Patients forget to log symptoms regularly
   - Handwritten notes are difficult to read and interpret
   - No standardized severity scales

2. **Lack of Real-Time Monitoring**
   - Doctors only see patient data during scheduled appointments
   - Critical symptom changes may go unnoticed between visits
   - No immediate alerts for severe conditions

3. **Poor Data Analysis**
   - Manual trend analysis is time-consuming and error-prone
   - Difficult to identify patterns across multiple patients
   - No visual representation of symptom progression

4. **Communication Barriers**
   - Patients struggle to articulate symptom severity
   - No structured format for reporting
   - Delayed response to urgent situations

5. **Medication Non-Adherence**
   - No reminder system for medication schedules
   - Difficult to track adherence rates
   - Doctors cannot monitor compliance remotely

### Impact on Patient Care
- Suboptimal treatment adjustments due to incomplete data
- Increased emergency visits due to unmonitored symptom escalation
- Lower quality of life for patients
- Higher healthcare costs

---

## Slide 4: Proposed System

### System Architecture
A modern, cloud-based web application with role-based dashboards for patients and doctors, built on a scalable tech stack.

### Core Features

**For Patients:**
1. **Medication Tracking Module**
   - Add/edit/delete medications with dosage and frequency
   - Quick-add feature for common lung cancer medications
   - "Take Medicine" button for adherence logging
   - Visual medication schedule display

2. **Symptom Logger**
   - Track breathlessness, fatigue, and nausea (0-5 scale)
   - Time-stamped symptom entries
   - One entry per day with edit capability
   - Automatic high-severity alerts (≥4)
   - 10-entry symptom history view

3. **Diet Suggestion Engine**
   - Personalized dietary recommendations based on current symptoms
   - Nausea-specific meal suggestions
   - Nutritional guidance for lung cancer patients

4. **Real-Time Alerts**
   - Visual warnings for high-severity symptoms
   - Recommendations to contact doctor immediately

**For Doctors:**
1. **Patient Management Dashboard**
   - View all assigned patients in one interface
   - Quick access to patient reports
   - Patient search and filtering

2. **Analytics & Visualization**
   - 7-day symptom trend charts (Recharts library)
   - Medication adherence rate calculations
   - Severity pattern identification
   - Exportable patient reports

3. **Detailed Patient Reports**
   - Comprehensive symptom history
   - Medication compliance tracking
   - Time-stamped symptom entries
   - Notes and observations

### Technical Advantages

1. **Real-Time Data Synchronization**
   - Instant updates via Supabase
   - No data lag between patient logging and doctor viewing

2. **Role-Based Access Control (RBAC)**
   - Secure authentication via Supabase Auth
   - Automatic routing based on user role
   - Protected routes prevent unauthorized access

3. **Responsive Design**
   - Works on desktop, tablet, and mobile devices
   - Accessible from anywhere with internet connection

4. **Data Security**
   - Row Level Security (RLS) policies in Supabase
   - Encrypted data transmission
   - HIPAA-compliant architecture potential

5. **Scalability**
   - Cloud-based infrastructure (Supabase)
   - Can handle multiple doctors and hundreds of patients
   - Easy to add new features and modules

### User Experience Enhancements
- Clean, medical-professional aesthetic (teal and slate color scheme)
- Intuitive navigation with minimal clicks
- Clear visual feedback for all actions
- Accessibility-focused design (high contrast, clear typography)

---

## Slide 5: Module Description

### 1. Authentication Module
**Purpose:** Secure user registration and login with role assignment

**Components:**
- `Login.jsx` - User authentication interface
- `Signup.jsx` - New user registration with role selection
- `AuthContext.jsx` - Global authentication state management
- `ProtectedRoute.jsx` - Route protection based on user role

**Functionality:**
- Email/password authentication via Supabase Auth
- Role selection during signup (Patient/Doctor)
- Automatic profile creation in database
- Session management and persistence
- Secure logout functionality

---

### 2. Patient Dashboard Module
**Purpose:** Central hub for patients to manage their health tracking

**Components:**
- `PatientDashboard.jsx` - Main patient interface
- `SymptomLogger.jsx` - Symptom tracking component
- `DietSuggestion.jsx` - Dietary recommendation component
- `MedicationManager.jsx` - Medication tracking component

**Functionality:**
- Display patient profile information
- Access to all patient features in one view
- Quick navigation between modules
- Real-time data updates
- Responsive layout for mobile access

---

### 3. Symptom Tracking Module
**Purpose:** Enable patients to log and monitor daily symptoms

**Key Features:**
- **Three Symptom Types:**
  - Breathlessness (Wind icon)
  - Fatigue (Zap icon)
  - Nausea (Activity icon)
  
- **Severity Scale:** 0-5 slider inputs
  - 0: None
  - 1-2: Mild
  - 3: Moderate
  - 4-5: Severe

- **Time Tracking:** Required time input for when symptoms occurred

- **One Entry Per Day:** Prevents duplicate entries, allows editing

- **Symptom History:** View last 10 entries with:
  - Date logged
  - Time of symptoms
  - Severity levels with color coding
  - Optional notes
  - High-severity warnings

- **Visual Indicators:**
  - Green: Mild (0-2)
  - Yellow: Moderate (3)
  - Red: Severe (4-5)

**Database Integration:**
- Stores in `symptoms` table
- Fields: patient_id, breathlessness, fatigue, nausea, timing, notes, created_at

---

### 4. Medication Management Module
**Purpose:** Track prescribed medications and adherence

**Features:**
- **Add Medications:**
  - Medication name
  - Dosage (e.g., "50mg")
  - Frequency (e.g., "Twice daily")
  
- **Quick Add Presets:**
  - Cisplatin (50mg, Once daily)
  - Carboplatin (100mg, Weekly)
  - Paclitaxel (75mg, Weekly)
  - Erlotinib (150mg, Once daily)

- **Medication Actions:**
  - Edit existing medications
  - Delete medications
  - "Take Medicine" button for adherence logging

- **Adherence Tracking:**
  - Logs timestamp when patient takes medication
  - Stored in `medication_logs` table
  - Used for adherence rate calculations

**Database Integration:**
- `medications` table: Stores medication details
- `medication_logs` table: Tracks when medications are taken

---

### 5. Diet Suggestion Module
**Purpose:** Provide personalized dietary recommendations

**Features:**
- **Symptom-Based Suggestions:**
  - Analyzes current symptom levels
  - Focuses on nausea management
  - Provides specific meal ideas

- **Recommendation Categories:**
  - High nausea (≥3): Bland, easy-to-digest foods
  - Moderate symptoms: Balanced nutrition
  - Low symptoms: Energy-boosting meals

- **Sample Suggestions:**
  - Ginger tea for nausea
  - Small, frequent meals
  - High-protein foods for fatigue
  - Hydration recommendations

**Database Integration:**
- Reads from `symptoms` table to get latest symptom data
- Stores dietary logs in `diet_logs` table (optional)

---

### 6. Doctor Dashboard Module
**Purpose:** Comprehensive patient monitoring and analytics

**Components:**
- `DoctorDashboard.jsx` - Main doctor interface
- `PatientReport.jsx` - Detailed patient analytics

**Functionality:**
- **Patient List View:**
  - Display all assigned patients
  - Patient name and basic info
  - "View Report" button for each patient

- **Patient Assignment:**
  - Managed via `patient_details` table
  - Links patients to specific doctors via `doctor_id`

---

### 7. Patient Analytics Module
**Purpose:** Visualize patient data for clinical decision-making

**Features:**
- **Symptom Trend Chart:**
  - 7-day line chart using Recharts
  - Three lines: Breathlessness, Fatigue, Nausea
  - Color-coded for easy identification
  - Interactive tooltips

- **Medication Adherence:**
  - Calculates percentage of medications taken on time
  - Visual progress indicator
  - Adherence rate formula: (logs taken / total expected) × 100

- **Recent Symptoms:**
  - Displays last 5 symptom entries
  - Shows date, time, and severity levels
  - Highlights high-severity entries

- **Patient Information:**
  - Name, age, contact details
  - Medical history summary

**Database Queries:**
- Fetches symptom data for last 7 days
- Aggregates medication logs
- Joins patient profile data

---

### 8. Database Module
**Purpose:** Centralized data storage and management

**Technology:** Supabase (PostgreSQL)

**Tables:**
1. `profiles` - User authentication and role data
2. `patient_details` - Patient-specific information
3. `medications` - Medication prescriptions
4. `medication_logs` - Adherence tracking
5. `symptoms` - Daily symptom entries
6. `diet_logs` - Dietary tracking (optional)

**Security:**
- Row Level Security (RLS) policies
- User-specific data isolation
- Encrypted connections

---

## Slide 6: Module Design and Code

### 1. Authentication Flow

**Design Pattern:** Context API for global state management

**Key Code: AuthContext.jsx**
```javascript
// Core authentication logic
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  // Fetch user profile from database
  const fetchProfile = async (userId) => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    setProfile(data)
  }

  // Sign in function
  const signIn = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email, password
    })
    if (!error) await fetchProfile(data.user.id)
    return { data, error }
  }

  // Sign up function
  const signUp = async (email, password, role, additionalData) => {
    const { data, error } = await supabase.auth.signUp({
      email, password
    })
    if (!error) {
      // Create profile entry
      await supabase.from('profiles').insert({
        id: data.user.id,
        email,
        role,
        full_name: additionalData.full_name
      })
    }
    return { data, error }
  }
}
```

**Protected Route Implementation:**
```javascript
export const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, profile, loading } = useAuth()

  if (loading) return <LoadingSpinner />
  if (!user) return <Navigate to="/login" />
  if (profile?.role !== requiredRole) {
    return <Navigate to={profile?.role === 'patient' 
      ? '/patient-dashboard' 
      : '/doctor-dashboard'} />
  }

  return children
}
```

---

### 2. Symptom Logger Design

**Component Architecture:**
- State management with React hooks
- Real-time database operations
- Form validation and error handling

**Key Code: SymptomLogger.jsx**
```javascript
const SymptomLogger = ({ onSymptomLogged }) => {
  const [breathlessness, setBreathlessness] = useState(0)
  const [fatigue, setFatigue] = useState(0)
  const [nausea, setNausea] = useState(0)
  const [timing, setTiming] = useState('')
  const [notes, setNotes] = useState('')
  const [todayEntry, setTodayEntry] = useState(null)
  const [isEditing, setIsEditing] = useState(false)

  // Check if entry exists for today
  const checkTodayEntry = async () => {
    const today = new Date().toISOString().split('T')[0]
    const { data } = await supabase
      .from('symptoms')
      .select('*')
      .eq('patient_id', user.id)
      .gte('created_at', `${today}T00:00:00`)
      .lte('created_at', `${today}T23:59:59`)
      .single()

    if (data) {
      setTodayEntry(data)
      setIsEditing(true)
      // Pre-fill form with existing values
      setBreathlessness(data.breathlessness)
      setFatigue(data.fatigue)
      setNausea(data.nausea)
      setTiming(data.timing)
      setNotes(data.notes || '')
    }
  }

  // Submit or update symptom entry
  const handleSubmit = async (e) => {
    e.preventDefault()

    const symptomData = {
      patient_id: user.id,
      breathlessness,
      fatigue,
      nausea,
      timing,
      notes
    }

    if (isEditing && todayEntry) {
      // Update existing entry
      const { error } = await supabase
        .from('symptoms')
        .update(symptomData)
        .eq('id', todayEntry.id)
    } else {
      // Insert new entry
      const { error } = await supabase
        .from('symptoms')
        .insert([symptomData])
    }

    // Trigger callback for parent component
    if (onSymptomLogged) onSymptomLogged()
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Time input */}
      <input 
        type="time" 
        value={timing}
        onChange={(e) => setTiming(e.target.value)}
        required 
      />

      {/* Symptom sliders */}
      <SymptomSlider 
        label="Breathlessness"
        value={breathlessness}
        onChange={setBreathlessness}
        icon={Wind}
      />

      <button type="submit">
        {isEditing ? 'Update Symptoms' : 'Log Symptoms'}
      </button>
    </form>
  )
}
```

---

### 3. Medication Manager Design

**Key Code: MedicationManager.jsx**
```javascript
const MedicationManager = ({ patientId }) => {
  const [medications, setMedications] = useState([])
  const [newMed, setNewMed] = useState({
    name: '', dosage: '', frequency: ''
  })

  // Fetch medications from database
  const fetchMedications = async () => {
    const { data } = await supabase
      .from('medications')
      .select('*')
      .eq('patient_id', patientId)
      .order('created_at', { ascending: false })
    
    setMedications(data || [])
  }

  // Add new medication
  const handleAddMedication = async (e) => {
    e.preventDefault()
    
    const { error } = await supabase
      .from('medications')
      .insert([{
        patient_id: patientId,
        name: newMed.name,
        dosage: newMed.dosage,
        frequency: newMed.frequency
      }])

    if (!error) {
      fetchMedications()
      setNewMed({ name: '', dosage: '', frequency: '' })
    }
  }

  // Log medication taken
  const handleTakeMedicine = async (medId) => {
    const { error } = await supabase
      .from('medication_logs')
      .insert([{
        medication_id: medId,
        patient_id: patientId,
        taken_at: new Date().toISOString()
      }])

    if (!error) {
      alert('Medication logged successfully!')
    }
  }

  return (
    <div>
      {/* Add medication form */}
      <form onSubmit={handleAddMedication}>
        <input 
          placeholder="Medication name"
          value={newMed.name}
          onChange={(e) => setNewMed({...newMed, name: e.target.value})}
        />
        {/* Dosage and frequency inputs */}
        <button type="submit">Add Medication</button>
      </form>

      {/* Medication list */}
      {medications.map(med => (
        <div key={med.id}>
          <h3>{med.name}</h3>
          <p>{med.dosage} - {med.frequency}</p>
          <button onClick={() => handleTakeMedicine(med.id)}>
            Take Medicine
          </button>
        </div>
      ))}
    </div>
  )
}
```

---

### 4. Patient Analytics Design

**Key Code: PatientReport.jsx**
```javascript
const PatientReport = ({ patientId }) => {
  const [symptomData, setSymptomData] = useState([])
  const [adherenceRate, setAdherenceRate] = useState(0)

  // Fetch 7-day symptom trends
  const fetchSymptomTrends = async () => {
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

    const { data } = await supabase
      .from('symptoms')
      .select('*')
      .eq('patient_id', patientId)
      .gte('created_at', sevenDaysAgo.toISOString())
      .order('created_at', { ascending: true })

    // Format data for Recharts
    const chartData = data.map(entry => ({
      date: format(new Date(entry.created_at), 'MMM dd'),
      breathlessness: entry.breathlessness,
      fatigue: entry.fatigue,
      nausea: entry.nausea
    }))

    setSymptomData(chartData)
  }

  // Calculate medication adherence
  const calculateAdherence = async () => {
    // Get total medications
    const { data: meds } = await supabase
      .from('medications')
      .select('id')
      .eq('patient_id', patientId)

    // Get logs from last 7 days
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

    const { data: logs } = await supabase
      .from('medication_logs')
      .select('*')
      .eq('patient_id', patientId)
      .gte('taken_at', sevenDaysAgo.toISOString())

    // Calculate rate
    const expectedDoses = meds.length * 7 // Simplified
    const actualDoses = logs.length
    const rate = (actualDoses / expectedDoses) * 100

    setAdherenceRate(Math.round(rate))
  }

  return (
    <div>
      {/* Symptom trend chart */}
      <LineChart width={600} height={300} data={symptomData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis domain={[0, 5]} />
        <Tooltip />
        <Legend />
        <Line 
          type="monotone" 
          dataKey="breathlessness" 
          stroke="#3b82f6" 
          name="Breathlessness"
        />
        <Line 
          type="monotone" 
          dataKey="fatigue" 
          stroke="#f59e0b" 
          name="Fatigue"
        />
        <Line 
          type="monotone" 
          dataKey="nausea" 
          stroke="#10b981" 
          name="Nausea"
        />
      </LineChart>

      {/* Adherence rate */}
      <div>
        <h3>Medication Adherence</h3>
        <p>{adherenceRate}%</p>
      </div>
    </div>
  )
}
```

---

### 5. Routing Architecture

**Key Code: App.jsx**
```javascript
function AppRoutes() {
  const { user, profile, loading } = useAuth()

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      
      {/* Protected patient route */}
      <Route
        path="/patient-dashboard"
        element={
          <ProtectedRoute requiredRole="patient">
            <PatientDashboard />
          </ProtectedRoute>
        }
      />
      
      {/* Protected doctor route */}
      <Route
        path="/doctor-dashboard"
        element={
          <ProtectedRoute requiredRole="doctor">
            <DoctorDashboard />
          </ProtectedRoute>
        }
      />
      
      {/* Default redirect */}
      <Route 
        path="/" 
        element={
          <Navigate to={
            user 
              ? (profile?.role === 'patient' 
                  ? '/patient-dashboard' 
                  : '/doctor-dashboard')
              : '/login'
          } />
        } 
      />
    </Routes>
  )
}
```

---

## Slide 7: Database Description

### Database Technology
**Supabase (PostgreSQL)** - Cloud-hosted, real-time database with built-in authentication

### Database Schema

#### 1. **profiles** Table
**Purpose:** Store user authentication and role information

| Column | Type | Description | Constraints |
|--------|------|-------------|-------------|
| id | UUID | User ID (from Supabase Auth) | PRIMARY KEY |
| email | TEXT | User email address | UNIQUE, NOT NULL |
| role | TEXT | User role (patient/doctor) | NOT NULL |
| full_name | TEXT | User's full name | NOT NULL |
| created_at | TIMESTAMP | Account creation time | DEFAULT NOW() |

**Relationships:**
- Referenced by `patient_details.patient_id`
- Referenced by `medications.patient_id`
- Referenced by `symptoms.patient_id`

---

#### 2. **patient_details** Table
**Purpose:** Store patient-specific medical information

| Column | Type | Description | Constraints |
|--------|------|-------------|-------------|
| id | SERIAL | Auto-incrementing ID | PRIMARY KEY |
| patient_id | UUID | Reference to profiles | FOREIGN KEY, NOT NULL |
| doctor_id | UUID | Assigned doctor | FOREIGN KEY |
| age | INTEGER | Patient age | |
| diagnosis | TEXT | Medical diagnosis | |
| contact_number | TEXT | Phone number | |
| emergency_contact | TEXT | Emergency contact info | |
| created_at | TIMESTAMP | Record creation time | DEFAULT NOW() |

**Relationships:**
- `patient_id` → `profiles.id`
- `doctor_id` → `profiles.id` (where role='doctor')

**Indexes:**
- Index on `patient_id` for fast lookups
- Index on `doctor_id` for doctor dashboard queries

---

#### 3. **medications** Table
**Purpose:** Store prescribed medications for patients

| Column | Type | Description | Constraints |
|--------|------|-------------|-------------|
| id | SERIAL | Auto-incrementing ID | PRIMARY KEY |
| patient_id | UUID | Reference to patient | FOREIGN KEY, NOT NULL |
| name | TEXT | Medication name | NOT NULL |
| dosage | TEXT | Dosage amount (e.g., "50mg") | NOT NULL |
| frequency | TEXT | How often to take (e.g., "Twice daily") | NOT NULL |
| created_at | TIMESTAMP | When medication was added | DEFAULT NOW() |
| updated_at | TIMESTAMP | Last update time | DEFAULT NOW() |

**Relationships:**
- `patient_id` → `profiles.id`
- Referenced by `medication_logs.medication_id`

**Sample Data:**
```sql
INSERT INTO medications (patient_id, name, dosage, frequency) VALUES
('uuid-123', 'Cisplatin', '50mg', 'Once daily'),
('uuid-123', 'Carboplatin', '100mg', 'Weekly');
```

---

#### 4. **medication_logs** Table
**Purpose:** Track when patients take their medications (adherence tracking)

| Column | Type | Description | Constraints |
|--------|------|-------------|-------------|
| id | SERIAL | Auto-incrementing ID | PRIMARY KEY |
| medication_id | INTEGER | Reference to medication | FOREIGN KEY, NOT NULL |
| patient_id | UUID | Reference to patient | FOREIGN KEY, NOT NULL |
| taken_at | TIMESTAMP | When medication was taken | NOT NULL |
| created_at | TIMESTAMP | Log creation time | DEFAULT NOW() |

**Relationships:**
- `medication_id` → `medications.id`
- `patient_id` → `profiles.id`

**Usage:**
- Each time patient clicks "Take Medicine", a new log entry is created
- Doctors query this table to calculate adherence rates

**Adherence Calculation Query:**
```sql
SELECT 
  COUNT(*) as doses_taken,
  (COUNT(*) * 100.0 / (SELECT COUNT(*) FROM medications WHERE patient_id = 'uuid-123') / 7) as adherence_rate
FROM medication_logs
WHERE patient_id = 'uuid-123'
  AND taken_at >= NOW() - INTERVAL '7 days';
```

---

#### 5. **symptoms** Table
**Purpose:** Store daily symptom entries from patients

| Column | Type | Description | Constraints |
|--------|------|-------------|-------------|
| id | SERIAL | Auto-incrementing ID | PRIMARY KEY |
| patient_id | UUID | Reference to patient | FOREIGN KEY, NOT NULL |
| breathlessness | INTEGER | Severity level (0-5) | NOT NULL, CHECK (0-5) |
| fatigue | INTEGER | Severity level (0-5) | NOT NULL, CHECK (0-5) |
| nausea | INTEGER | Severity level (0-5) | NOT NULL, CHECK (0-5) |
| timing | TEXT | Time symptoms occurred (HH:MM) | NOT NULL |
| notes | TEXT | Additional patient notes | |
| created_at | TIMESTAMP | When entry was logged | DEFAULT NOW() |
| updated_at | TIMESTAMP | Last update time | DEFAULT NOW() |

**Relationships:**
- `patient_id` → `profiles.id`

**Constraints:**
- One entry per patient per day (enforced in application logic)
- Severity values must be between 0-5

**Sample Data:**
```sql
INSERT INTO symptoms (patient_id, breathlessness, fatigue, nausea, timing, notes) VALUES
('uuid-123', 3, 4, 2, '09:30', 'Felt tired after morning walk');
```

**Query for 7-Day Trends:**
```sql
SELECT 
  DATE(created_at) as date,
  breathlessness,
  fatigue,
  nausea,
  timing
FROM symptoms
WHERE patient_id = 'uuid-123'
  AND created_at >= NOW() - INTERVAL '7 days'
ORDER BY created_at ASC;
```

---

#### 6. **diet_logs** Table (Optional)
**Purpose:** Store dietary tracking data

| Column | Type | Description | Constraints |
|--------|------|-------------|-------------|
| id | SERIAL | Auto-incrementing ID | PRIMARY KEY |
| patient_id | UUID | Reference to patient | FOREIGN KEY, NOT NULL |
| meal_type | TEXT | Breakfast/Lunch/Dinner | |
| food_items | TEXT | What was eaten | |
| created_at | TIMESTAMP | When logged | DEFAULT NOW() |

**Note:** Currently not actively used in the application but available for future enhancements.

---

### Row Level Security (RLS) Policies

**Purpose:** Ensure data isolation and security

**Example Policies:**

1. **Patients can only view their own data:**
```sql
CREATE POLICY "Patients view own symptoms"
ON symptoms FOR SELECT
USING (auth.uid() = patient_id);
```

2. **Doctors can view their assigned patients:**
```sql
CREATE POLICY "Doctors view assigned patients"
ON symptoms FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM patient_details
    WHERE patient_details.patient_id = symptoms.patient_id
      AND patient_details.doctor_id = auth.uid()
  )
);
```

3. **Patients can insert/update their own symptoms:**
```sql
CREATE POLICY "Patients manage own symptoms"
ON symptoms FOR INSERT
WITH CHECK (auth.uid() = patient_id);
```

---

### Database Indexes

**Performance Optimization:**

```sql
-- Index for patient lookups
CREATE INDEX idx_symptoms_patient_id ON symptoms(patient_id);
CREATE INDEX idx_medications_patient_id ON medications(patient_id);
CREATE INDEX idx_medication_logs_patient_id ON medication_logs(patient_id);

-- Index for date-based queries
CREATE INDEX idx_symptoms_created_at ON symptoms(created_at);
CREATE INDEX idx_medication_logs_taken_at ON medication_logs(taken_at);

-- Composite index for doctor dashboard
CREATE INDEX idx_patient_details_doctor ON patient_details(doctor_id, patient_id);
```

---

### Database Connection

**Supabase Client Configuration:**
```javascript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

**Environment Variables (.env):**
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

---

## Slide 8: Flowchart (UML Diagram)

### System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     USER INTERFACE LAYER                     │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐              ┌──────────────┐            │
│  │   Login/     │              │   Signup     │            │
│  │   Signup     │──────────────│   (Role      │            │
│  │   Page       │              │   Selection) │            │
│  └──────┬───────┘              └──────┬───────┘            │
│         │                              │                     │
│         └──────────┬───────────────────┘                     │
│                    │                                         │
│                    ▼                                         │
│         ┌──────────────────┐                                │
│         │  Authentication  │                                │
│         │  Context (RBAC)  │                                │
│         └──────────┬───────┘                                │
│                    │                                         │
│         ┌──────────┴──────────┐                             │
│         │                     │                             │
│         ▼                     ▼                             │
│  ┌─────────────┐      ┌─────────────┐                      │
│  │   Patient   │      │   Doctor    │                      │
│  │  Dashboard  │      │  Dashboard  │                      │
│  └─────────────┘      └─────────────┘                      │
│         │                     │                             │
│         │                     │                             │
└─────────┼─────────────────────┼─────────────────────────────┘
          │                     │
          ▼                     ▼
┌─────────────────────────────────────────────────────────────┐
│                   COMPONENT LAYER                            │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  PATIENT COMPONENTS          DOCTOR COMPONENTS               │
│  ┌──────────────────┐       ┌──────────────────┐           │
│  │ Symptom Logger   │       │ Patient List     │           │
│  │ - Track symptoms │       │ - View patients  │           │
│  │ - 0-5 scale      │       │ - Search/filter  │           │
│  │ - Time entry     │       └────────┬─────────┘           │
│  │ - Edit mode      │                │                      │
│  └────────┬─────────┘                ▼                      │
│           │              ┌──────────────────┐               │
│  ┌────────┴─────────┐    │ Patient Report   │               │
│  │ Medication       │    │ - Symptom trends │               │
│  │ Manager          │    │ - 7-day charts   │               │
│  │ - Add/edit meds  │    │ - Adherence rate │               │
│  │ - Take medicine  │    │ - History view   │               │
│  │ - Quick add      │    └────────┬─────────┘               │
│  └────────┬─────────┘             │                         │
│           │                        │                         │
│  ┌────────┴─────────┐             │                         │
│  │ Diet Suggestion  │             │                         │
│  │ - Symptom-based  │             │                         │
│  │ - Meal ideas     │             │                         │
│  │ - Nausea focus   │             │                         │
│  └────────┬─────────┘             │                         │
│           │                        │                         │
└───────────┼────────────────────────┼─────────────────────────┘
            │                        │
            ▼                        ▼
┌─────────────────────────────────────────────────────────────┐
│                   DATA ACCESS LAYER                          │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│              ┌──────────────────────┐                        │
│              │  Supabase Client     │                        │
│              │  - API calls         │                        │
│              │  - Real-time sync    │                        │
│              │  - Authentication    │                        │
│              └──────────┬───────────┘                        │
│                         │                                     │
└─────────────────────────┼─────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                   DATABASE LAYER (Supabase)                  │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ profiles │  │ patient_ │  │medications│ │ symptoms │   │
│  │          │  │ details  │  │           │  │          │   │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘   │
│       │             │              │             │          │
│       └─────────────┴──────────────┴─────────────┘          │
│                     │                                        │
│            ┌────────┴────────┐                              │
│            │                 │                              │
│     ┌──────▼──────┐  ┌──────▼──────┐                       │
│     │medication_  │  │  diet_logs  │                       │
│     │   logs      │  │  (optional) │                       │
│     └─────────────┘  └─────────────┘                       │
│                                                               │
│  Row Level Security (RLS) Policies Applied                   │
│  - Patient data isolation                                    │
│  - Doctor access to assigned patients only                   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

### User Flow Diagrams

#### Patient Workflow

```
START
  │
  ▼
[Login/Signup]
  │
  ├─ Select Role: Patient
  │
  ▼
[Patient Dashboard]
  │
  ├─────────────┬─────────────┬─────────────┐
  │             │             │             │
  ▼             ▼             ▼             ▼
[Medication] [Symptom]   [Diet]      [View Profile]
[Manager]    [Logger]    [Suggestions]
  │             │             │
  │             │             │
  ▼             ▼             ▼
Add/Edit    Log Daily    View Personalized
Medications  Symptoms     Recommendations
  │             │             │
  ▼             ▼             │
Take Medicine  ├─ Breathlessness (0-5)
Button         ├─ Fatigue (0-5)
  │            ├─ Nausea (0-5)
  │            ├─ Time of symptoms
  │            └─ Optional notes
  │             │
  │             ▼
  │         [Check Today's Entry]
  │             │
  │             ├─ Exists? → Edit Mode
  │             └─ New? → Insert Mode
  │             │
  │             ▼
  │         [Submit to Database]
  │             │
  │             ▼
  │         [High Severity Alert?]
  │             │
  │             ├─ Yes (≥4) → Show Warning
  │             └─ No → Success Message
  │             │
  ▼             ▼
[Log to       [View Symptom History]
medication_   (Last 10 entries)
logs table]
  │             │
  └─────────────┴─────────────┘
                │
                ▼
        [Data Available for Doctor]
                │
                ▼
              END
```

---

#### Doctor Workflow

```
START
  │
  ▼
[Login/Signup]
  │
  ├─ Select Role: Doctor
  │
  ▼
[Doctor Dashboard]
  │
  ▼
[View Assigned Patients List]
  │
  ├─ Query: patient_details WHERE doctor_id = current_user
  │
  ▼
[Select Patient]
  │
  ▼
[Click "View Report"]
  │
  ▼
[Patient Report Component]
  │
  ├─────────────┬─────────────┬─────────────┐
  │             │             │             │
  ▼             ▼             ▼             ▼
[Patient     [Symptom     [Medication  [Recent
 Info]        Trends]      Adherence]   Symptoms]
  │             │             │             │
  │             │             │             │
  ▼             ▼             ▼             ▼
Display:    7-Day Line    Calculate:   Last 5
- Name      Chart with    - Logs taken  entries
- Age       3 lines:      - Expected    with:
- Contact   • Breathless  doses         - Date
- Diagnosis • Fatigue     - Percentage  - Time
            • Nausea                    - Severity
  │             │             │             │
  │             ▼             │             │
  │      [Interactive         │             │
  │       Recharts]           │             │
  │       - Tooltips          │             │
  │       - Legend            │             │
  │       - Color-coded       │             │
  │             │             │             │
  └─────────────┴─────────────┴─────────────┘
                │
                ▼
        [Analyze Patient Data]
                │
                ▼
        [Make Clinical Decisions]
                │
                ├─ Adjust medications?
                ├─ Schedule appointment?
                └─ Monitor trends
                │
                ▼
              END
```

---

### Data Flow Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                    PATIENT ACTIONS                            │
└───────────┬──────────────────────────────────────────────────┘
            │
            ├─ Log Symptoms ────────────────┐
            │                                │
            ├─ Add Medication ───────────────┤
            │                                │
            ├─ Take Medicine ────────────────┤
            │                                │
            └─ View Diet Suggestions ────────┤
                                             │
                                             ▼
                                ┌────────────────────────┐
                                │  Supabase API Layer    │
                                │  - Validate data       │
                                │  - Check RLS policies  │
                                │  - Execute queries     │
                                └────────┬───────────────┘
                                         │
                                         ▼
                                ┌────────────────────────┐
                                │  PostgreSQL Database   │
                                │  - Insert/Update data  │
                                │  - Trigger timestamps  │
                                │  - Enforce constraints │
                                └────────┬───────────────┘
                                         │
                                         ▼
                                ┌────────────────────────┐
                                │  Real-time Sync        │
                                │  - Update UI           │
                                │  - Notify changes      │
                                └────────┬───────────────┘
                                         │
                    ┌────────────────────┴────────────────────┐
                    │                                         │
                    ▼                                         ▼
        ┌───────────────────────┐              ┌───────────────────────┐
        │  Patient Dashboard    │              │  Doctor Dashboard     │
        │  - Updated symptoms   │              │  - Fresh patient data │
        │  - Medication list    │              │  - Updated charts     │
        │  - Diet suggestions   │              │  - New adherence rate │
        └───────────────────────┘              └───────────────────────┘
```

---

### Sequence Diagram: Logging Symptoms

```
Patient      SymptomLogger    Supabase      Database
  │               │              │              │
  │ Fill form     │              │              │
  │──────────────>│              │              │
  │               │              │              │
  │ Click Submit  │              │              │
  │──────────────>│              │              │
  │               │              │              │
  │               │ Check today's entry         │
  │               │─────────────>│              │
  │               │              │ SELECT query │
  │               │              │─────────────>│
  │               │              │<─────────────│
  │               │<─────────────│ Entry exists?│
  │               │              │              │
  │               │ IF exists:   │              │
  │               │ UPDATE query │              │
  │               │─────────────>│              │
  │               │              │ UPDATE row   │
  │               │              │─────────────>│
  │               │              │<─────────────│
  │               │<─────────────│ Success      │
  │               │              │              │
  │               │ IF new:      │              │
  │               │ INSERT query │              │
  │               │─────────────>│              │
  │               │              │ INSERT row   │
  │               │              │─────────────>│
  │               │              │<─────────────│
  │               │<─────────────│ Success      │
  │               │              │              │
  │               │ Check severity              │
  │               │ IF ≥4: Show alert           │
  │<──────────────│              │              │
  │ Success msg   │              │              │
  │               │              │              │
  │               │ Trigger callback            │
  │               │ (onSymptomLogged)           │
  │               │              │              │
  │               │ Refresh history             │
  │               │─────────────>│              │
  │               │              │ SELECT last 10│
  │               │              │─────────────>│
  │               │              │<─────────────│
  │               │<─────────────│ History data │
  │               │              │              │
  │<──────────────│              │              │
  │ Display history              │              │
  │               │              │              │
```

---

### Class Diagram (Component Structure)

```
┌─────────────────────────────────────────────────────────────┐
│                         App.jsx                              │
├─────────────────────────────────────────────────────────────┤
│ - Router configuration                                       │
│ - Route definitions                                          │
│ - AuthProvider wrapper                                       │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ├─ Uses
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    AuthContext.jsx                           │
├─────────────────────────────────────────────────────────────┤
│ State:                                                       │
│ - user: User | null                                          │
│ - profile: Profile | null                                    │
│ - loading: boolean                                           │
│                                                               │
│ Methods:                                                     │
│ + signIn(email, password): Promise                           │
│ + signUp(email, password, role, data): Promise               │
│ + signOut(): Promise                                         │
│ + fetchProfile(userId): Promise                              │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ├─ Provides context to
                     │
        ┌────────────┴────────────┐
        │                         │
        ▼                         ▼
┌──────────────────┐    ┌──────────────────┐
│ PatientDashboard │    │ DoctorDashboard  │
├──────────────────┤    ├──────────────────┤
│ State:           │    │ State:           │
│ - medications[]  │    │ - patients[]     │
│ - symptoms[]     │    │ - selectedPatient│
│                  │    │                  │
│ Components:      │    │ Components:      │
│ - SymptomLogger  │    │ - PatientReport  │
│ - MedicationMgr  │    │ - PatientList    │
│ - DietSuggestion │    │                  │
└────────┬─────────┘    └────────┬─────────┘
         │                       │
         │                       │
         ▼                       ▼
┌──────────────────┐    ┌──────────────────┐
│ SymptomLogger    │    │ PatientReport    │
├──────────────────┤    ├──────────────────┤
│ Props:           │    │ Props:           │
│ - onSymptomLogged│    │ - patientId      │
│                  │    │                  │
│ State:           │    │ State:           │
│ - breathlessness │    │ - symptomData[]  │
│ - fatigue        │    │ - adherenceRate  │
│ - nausea         │    │ - patientInfo    │
│ - timing         │    │                  │
│ - notes          │    │ Methods:         │
│ - todayEntry     │    │ + fetchSymptoms()│
│ - isEditing      │    │ + calcAdherence()│
│                  │    │ + renderChart()  │
│ Methods:         │    │                  │
│ + checkTodayEntry│    │ Components:      │
│ + handleSubmit() │    │ - LineChart      │
│ + fetchHistory() │    │ - SymptomCards   │
└──────────────────┘    └──────────────────┘

┌──────────────────┐
│ MedicationManager│
├──────────────────┤
│ Props:           │
│ - patientId      │
│ - patientName    │
│                  │
│ State:           │
│ - medications[]  │
│ - newMed{}       │
│ - editingMed     │
│                  │
│ Methods:         │
│ + fetchMeds()    │
│ + handleAdd()    │
│ + handleUpdate() │
│ + handleDelete() │
│ + takeMedicine() │
└──────────────────┘

┌──────────────────┐
│ DietSuggestion   │
├──────────────────┤
│ Props:           │
│ - patientId      │
│                  │
│ State:           │
│ - symptoms       │
│ - suggestions[]  │
│                  │
│ Methods:         │
│ + fetchSymptoms()│
│ + generateSuggestions()│
└──────────────────┘
```

---

### Entity-Relationship Diagram (ERD)

```
┌─────────────────┐
│    profiles     │
├─────────────────┤
│ PK: id (UUID)   │
│    email        │
│    role         │
│    full_name    │
│    created_at   │
└────────┬────────┘
         │
         │ 1
         │
         │ referenced by
         │
         ├──────────────────────────────────┐
         │                                  │
         │ *                                │ *
         ▼                                  ▼
┌─────────────────┐              ┌─────────────────┐
│ patient_details │              │   medications   │
├─────────────────┤              ├─────────────────┤
│ PK: id          │              │ PK: id          │
│ FK: patient_id ─┼──┐           │ FK: patient_id ─┼──┐
│ FK: doctor_id ──┼──┼───┐       │    name         │  │
│    age          │  │   │       │    dosage       │  │
│    diagnosis    │  │   │       │    frequency    │  │
│    contact      │  │   │       │    created_at   │  │
│    emergency    │  │   │       │    updated_at   │  │
│    created_at   │  │   │       └────────┬────────┘  │
└─────────────────┘  │   │                │           │
                     │   │                │ 1         │
                     │   │                │           │
                     │   │                │ referenced│
                     │   │                │           │
                     │   │                │ *         │
                     │   │                ▼           │
                     │   │       ┌─────────────────┐  │
                     │   │       │medication_logs  │  │
                     │   │       ├─────────────────┤  │
                     │   │       │ PK: id          │  │
                     │   │       │ FK: medication_id  │
                     │   │       │ FK: patient_id ─┼──┘
                     │   │       │    taken_at     │
                     │   │       │    created_at   │
                     │   │       └─────────────────┘
                     │   │
                     │   │       ┌─────────────────┐
                     │   │       │    symptoms     │
                     │   │       ├─────────────────┤
                     │   │       │ PK: id          │
                     │   └──────>│ FK: patient_id  │
                     │           │    breathlessness│
                     │           │    fatigue      │
                     │           │    nausea       │
                     │           │    timing       │
                     │           │    notes        │
                     │           │    created_at   │
                     │           │    updated_at   │
                     │           └─────────────────┘
                     │
                     │           ┌─────────────────┐
                     │           │   diet_logs     │
                     │           ├─────────────────┤
                     │           │ PK: id          │
                     └──────────>│ FK: patient_id  │
                                 │    meal_type    │
                                 │    food_items   │
                                 │    created_at   │
                                 └─────────────────┘

Relationships:
─────────────
1. profiles (1) ──< (*) patient_details
   - One user profile can have one patient detail record
   
2. profiles (doctor) (1) ──< (*) patient_details
   - One doctor can be assigned to multiple patients
   
3. profiles (1) ──< (*) medications
   - One patient can have multiple medications
   
4. medications (1) ──< (*) medication_logs
   - One medication can have multiple log entries
   
5. profiles (1) ──< (*) symptoms
   - One patient can have multiple symptom entries
   
6. profiles (1) ──< (*) diet_logs
   - One patient can have multiple diet log entries
```

---

### State Management Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATION STATE                         │
└─────────────────────────────────────────────────────────────┘
                              │
                              │
                ┌─────────────┴─────────────┐
                │                           │
                ▼                           ▼
        ┌───────────────┐          ┌───────────────┐
        │ Global State  │          │  Local State  │
        │ (AuthContext) │          │ (Components)  │
        └───────┬───────┘          └───────┬───────┘
                │                           │
                │                           │
        ┌───────┴───────┐          ┌────────┴────────┐
        │               │          │                 │
        ▼               ▼          ▼                 ▼
    ┌──────┐      ┌─────────┐  ┌────────┐      ┌────────┐
    │ user │      │ profile │  │symptoms│      │  meds  │
    │      │      │  {role} │  │  []    │      │  []    │
    └──────┘      └─────────┘  └────────┘      └────────┘
        │               │          │                 │
        │               │          │                 │
        └───────┬───────┘          └────────┬────────┘
                │                           │
                ▼                           ▼
        ┌───────────────┐          ┌───────────────┐
        │  Persisted in │          │  Fetched from │
        │  Supabase Auth│          │  Supabase DB  │
        └───────────────┘          └───────────────┘
```

---

## Additional Slides (Optional)

### Slide 9: Implementation Highlights

**Key Technical Achievements:**

1. **Real-Time Data Synchronization**
   - Zero-latency updates between patient and doctor interfaces
   - Supabase real-time subscriptions for instant data refresh

2. **Smart Symptom Tracking**
   - One-entry-per-day with edit capability
   - Automatic severity detection and alerts
   - Time-stamped entries for pattern analysis

3. **Responsive Design**
   - Mobile-first approach
   - Works seamlessly on all device sizes
   - Touch-friendly UI elements

4. **Security Implementation**
   - Row Level Security (RLS) ensures data privacy
   - Role-based access control (RBAC)
   - Encrypted data transmission

5. **Performance Optimization**
   - Database indexing for fast queries
   - Lazy loading of components
   - Efficient state management

---

### Slide 10: Future Enhancements

**Planned Features:**

1. **Push Notifications**
   - Medication reminders via SMS/email
   - High-severity symptom alerts to doctors
   - Appointment reminders

2. **Advanced Analytics**
   - Machine learning for symptom prediction
   - Correlation analysis between medications and symptoms
   - Exportable PDF reports

3. **Telemedicine Integration**
   - Video consultation feature
   - In-app messaging between patient and doctor
   - Prescription management

4. **Wearable Device Integration**
   - Import data from fitness trackers
   - Automatic symptom detection
   - Heart rate and oxygen level monitoring

5. **Multi-Language Support**
   - Internationalization (i18n)
   - Support for regional languages

6. **AI-Powered Diet Suggestions**
   - Personalized meal plans
   - Recipe recommendations
   - Nutritional tracking

---

### Slide 11: Testing & Deployment

**Testing Strategy:**

1. **Unit Testing**
   - Component-level tests with Jest
   - Database query validation
   - Authentication flow testing

2. **Integration Testing**
   - End-to-end user workflows
   - API integration tests
   - Database transaction tests

3. **User Acceptance Testing (UAT)**
   - Beta testing with real patients and doctors
   - Feedback collection and iteration

**Deployment:**

- **Frontend:** Vercel/Netlify (automatic deployment from Git)
- **Backend:** Supabase (managed cloud hosting)
- **CI/CD:** GitHub Actions for automated testing and deployment
- **Monitoring:** Supabase Analytics + Sentry for error tracking

---

### Slide 12: Conclusion

**Project Summary:**

The Lung Cancer Care Assistant successfully addresses the critical gap in patient-doctor communication by providing:

✅ **Real-time symptom tracking** for better patient monitoring  
✅ **Medication adherence tracking** to improve treatment outcomes  
✅ **Comprehensive analytics** for data-driven clinical decisions  
✅ **Secure, role-based access** ensuring patient privacy  
✅ **Intuitive interface** accessible to users of all technical levels  

**Impact:**
- Improved patient outcomes through proactive symptom monitoring
- Enhanced doctor efficiency with centralized patient data
- Reduced emergency visits through early symptom detection
- Better treatment adherence and patient engagement

**Technology Stack:**
React + Vite + Supabase + Tailwind CSS + Recharts

**Status:** ✅ Fully functional and ready for deployment

---

## Presentation Tips

1. **Slide 1:** Keep it simple and professional. Include project logo if available.

2. **Slide 2:** Emphasize the problem-solution narrative. Use statistics if available (e.g., "70% of patients forget to log symptoms manually").

3. **Slide 3:** Use visuals to show the pain points of existing systems (e.g., image of paper diary with crossed-out entries).

4. **Slide 4:** Highlight the modern tech stack. Use architecture diagram for visual appeal.

5. **Slide 5:** Use icons for each module. Keep descriptions concise.

6. **Slide 6:** Show actual code snippets with syntax highlighting. Explain the logic briefly.

7. **Slide 7:** Use ER diagram. Highlight the relationships between tables.

8. **Slide 8:** Use flowcharts and UML diagrams. Color-code different user roles.

**Visual Recommendations:**
- Use consistent color scheme (teal #0ea5e9 for primary, slate for secondary)
- Include screenshots of actual application
- Use icons from Lucide React library
- Add animations for flowcharts (reveal step-by-step)

**Demo Recommendations:**
- Prepare a live demo or video walkthrough
- Show both patient and doctor workflows
- Demonstrate real-time data updates
- Highlight key features like symptom alerts and charts

---

## End of PPT Content
