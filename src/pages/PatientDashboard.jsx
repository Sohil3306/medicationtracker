import { useState, useEffect } from 'react'
import { useAuth } from '../AuthContext'
import { supabase } from '../supabaseClient'
import { Pill, Check, Clock, LogOut } from 'lucide-react'
import { format } from 'date-fns'
import { useNavigate } from 'react-router-dom'
import SymptomLogger from '../components/SymptomLogger'
import DietSuggestion from '../components/DietSuggestion'

export default function PatientDashboard() {
  const { profile, signOut } = useAuth()
  const navigate = useNavigate()
  const [medications, setMedications] = useState([])
  const [loading, setLoading] = useState(true)
  const [takingMed, setTakingMed] = useState(null)
  const [medicationLogs, setMedicationLogs] = useState({})

  useEffect(() => {
    fetchMedications()
    
    // Set up real-time subscription for medications
    const channel = supabase
      .channel('patient_medications')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'medications',
          filter: `patient_id=eq.${profile.id}`
        },
        (payload) => {
          console.log('Medication updated:', payload)
          fetchMedications()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [profile.id])

  const fetchMedications = async () => {
    try {
      const { data, error } = await supabase
        .from('medications')
        .select('*')
        .eq('patient_id', profile.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setMedications(data || [])
      
      // Fetch recent logs for each medication
      if (data && data.length > 0) {
        const today = new Date().toISOString().split('T')[0]
        const { data: logs, error: logsError } = await supabase
          .from('medication_logs')
          .select('*')
          .eq('patient_id', profile.id)
          .gte('taken_at', today)
          
        if (!logsError && logs) {
          const logsMap = {}
          logs.forEach(log => {
            if (!logsMap[log.medication_id]) {
              logsMap[log.medication_id] = []
            }
            logsMap[log.medication_id].push(log)
          })
          setMedicationLogs(logsMap)
        }
      }
    } catch (error) {
      console.error('Error fetching medications:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleTakeMedication = async (medicationId) => {
    setTakingMed(medicationId)
    try {
      const { error } = await supabase
        .from('medication_logs')
        .insert([
          {
            medication_id: medicationId,
            patient_id: profile.id,
            status: 'taken',
            taken_at: new Date().toISOString(),
          },
        ])

      if (error) throw error
      
      // Refresh medications to update the UI
      fetchMedications()
      
      // Show success feedback
      setTimeout(() => setTakingMed(null), 1000)
    } catch (error) {
      console.error('Error logging medication:', error)
      setTakingMed(null)
      alert('Failed to log medication')
    }
  }

  const handleSignOut = async () => {
    await signOut()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Welcome, {profile?.full_name}
              </h1>
              <p className="text-gray-600 text-sm mt-1">
                {format(new Date(), 'EEEE, MMMM d, yyyy')}
              </p>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Medication Tracker */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Pill className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Medication Tracker</h2>
            </div>

            {loading ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                <p className="mt-2 text-sm text-gray-600">Loading medications...</p>
              </div>
            ) : medications.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Pill className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>No medications added yet</p>
                <p className="text-sm mt-1">Your doctor will add medications for you</p>
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-700">
                  💡 Medications added by your doctor will appear here automatically
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {medications.map((med) => {
                  const todayLogs = medicationLogs[med.id] || []
                  const isTakenToday = todayLogs.some(log => log.status === 'taken')
                  
                  return (
                    <div
                      key={med.id}
                      className={`border rounded-lg p-4 transition ${
                        isTakenToday 
                          ? 'border-green-300 bg-green-50' 
                          : 'border-gray-200 hover:border-primary/50'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-gray-900">{med.name}</h3>
                            {isTakenToday && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-600 text-white text-xs rounded-full">
                                <Check className="w-3 h-3" />
                                Taken Today
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Pill className="w-4 h-4" />
                              {med.dosage}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {med.frequency}
                            </span>
                          </div>
                          {isTakenToday && todayLogs[0] && (
                            <div className="mt-2 text-xs text-green-700">
                              Last taken: {format(new Date(todayLogs[0].taken_at), 'h:mm a')}
                            </div>
                          )}
                        </div>
                        <button
                          onClick={() => handleTakeMedication(med.id)}
                          disabled={takingMed === med.id || isTakenToday}
                          className={`px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                            isTakenToday
                              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                              : takingMed === med.id
                              ? 'bg-green-500 text-white'
                              : 'bg-primary hover:bg-primary/90 text-white'
                          }`}
                        >
                          {takingMed === med.id ? (
                            <>
                              <Check className="w-4 h-4" />
                              Logging...
                            </>
                          ) : isTakenToday ? (
                            <>
                              <Check className="w-4 h-4" />
                              Taken
                            </>
                          ) : (
                            'Take Medicine'
                          )}
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Diet Suggestion */}
          <DietSuggestion />
        </div>

        {/* Symptom Logger */}
        <div className="mt-6">
          <SymptomLogger onSymptomLogged={fetchMedications} />
        </div>
      </div>
    </div>
  )
}
