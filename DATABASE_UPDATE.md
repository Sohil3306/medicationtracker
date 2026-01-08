# Database Update - Symptom Timing Feature

## Required SQL Migration

Run this SQL command in your **Supabase SQL Editor** to add the timing column:

```sql
-- Add timing column to symptoms table
ALTER TABLE symptoms ADD COLUMN IF NOT EXISTS timing TEXT;
```

## What This Does

- Adds a `timing` field to store when symptoms occurred (e.g., "09:30", "14:45")
- Allows patients to specify the exact time they experienced symptoms
- Enables better tracking and pattern analysis for doctors

## After Running the SQL

1. The symptom logger will now require patients to enter the time of symptoms
2. Patients can only log symptoms once per day
3. Patients can edit their entry if symptoms worsen throughout the day
4. Doctors will see the most recent symptom data with accurate timing information

---

**Note:** If you've already logged symptoms without timing, they will still display but won't show a time until edited.
