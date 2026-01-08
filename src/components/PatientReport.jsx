import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'
import { ArrowLeft, TrendingUp, Pill, Activity } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { format, subDays } from 'date-fns'

export default function PatientReport({ patient, onBack }) {
  const [symptomData, setSymptomData] = useState([])
  const [medicationLogs, setMedicationLogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPatientData()
  }, [patient])

  // Fetch recent symptom history for doctor view
  const [symptomHistory, setSymptomHistory] = useState([])
  const [historyLoading, setHistoryLoading] = useState(true)
  useEffect(() => {
    let ignore = false
    const fetchHistory = async () => {
      setHistoryLoading(true)
      const { data, error } = await supabase
        .from('symptoms')
        .select('*')
        .eq('patient_id', patient.id)
        .order('created_at', { ascending: false })
        .limit(10)
      if (!ignore) {
        setSymptomHistory(data || [])
        setHistoryLoading(false)
      }
    }
    fetchHistory()
    // Listen for custom event to refresh history
    const handler = () => fetchHistory()
    window.addEventListener('refresh-symptom-history', handler)
    return () => { ignore = true; window.removeEventListener('refresh-symptom-history', handler) }
  }, [patient])

  // Expose a manual refresh for the doctor
  const handleRefreshHistory = () => {
    window.dispatchEvent(new Event('refresh-symptom-history'))
  }

  const fetchPatientData = async () => {
    try {
      // Fetch symptom data for last 7 days
      const sevenDaysAgo = subDays(new Date(), 7).toISOString()
      
      console.log('Fetching symptoms for patient:', patient.id)
      
      const { data: symptoms, error: symptomsError } = await supabase
        .from('symptoms')
        .select('*')
        .eq('patient_id', patient.id)
        .gte('created_at', sevenDaysAgo)
        .order('created_at', { ascending: true })

      if (symptomsError) {
        console.error('Symptoms fetch error:', symptomsError)
        throw symptomsError
      }

      console.log('Fetched symptoms:', symptoms)

      // Format data for chart
      const chartData = symptoms?.map((s) => ({
        date: format(new Date(s.created_at), 'MMM dd'),
        breathlessness: s.breathlessness,
        fatigue: s.fatigue,
        nausea: s.nausea,
      })) || []

      setSymptomData(chartData)

      // Fetch medication adherence
      console.log('Fetching medication logs for patient:', patient.id)
      
      const { data: logs, error: logsError } = await supabase
        .from('medication_logs')
        .select(`
          *,
          medications (name)
        `)
        .eq('patient_id', patient.id)
        .gte('taken_at', sevenDaysAgo)
        .order('taken_at', { ascending: false })

      if (logsError) {
        console.error('Medication logs fetch error:', logsError)
        throw logsError
      }
      
      console.log('Fetched medication logs:', logs)
      setMedicationLogs(logs || [])
    } catch (error) {
      console.error('Error fetching patient data:', error)
    } finally {
      setLoading(false)
    }
  }

  const adherenceStats = () => {
    const total = medicationLogs.length
    const taken = medicationLogs.filter(log => log.status === 'taken').length
    const missed = medicationLogs.filter(log => log.status === 'missed').length
    const adherenceRate = total > 0 ? ((taken / total) * 100).toFixed(1) : 0

    return { total, taken, missed, adherenceRate }
  }

  const stats = adherenceStats()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-700 hover:text-gray-900 mb-3"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Patients
          </button>
          <h1 className="text-2xl font-bold text-gray-900">
            Patient Report: {patient.profiles?.full_name}
          </h1>
          <div className="flex gap-4 mt-2 text-sm text-gray-600">
            <span>📧 {patient.profiles?.email}</span>
            {patient.cancer_type && <span>🏥 {patient.cancer_type}</span>}
            {patient.treatment_stage && <span>💊 {patient.treatment_stage}</span>}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Symptom Severity Chart */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">
                  Symptom Severity (Last 7 Days)
                </h2>
              </div>

              {symptomData.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Activity className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No symptom data available for the last 7 days</p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={symptomData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis domain={[0, 5]} />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="breathlessness"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      name="Breathlessness"
                    />
                    <Line
                      type="monotone"
                      dataKey="fatigue"
                      stroke="#eab308"
                      strokeWidth={2}
                      name="Fatigue"
                    />
                    <Line
                      type="monotone"
                      dataKey="nausea"
                      stroke="#a855f7"
                      strokeWidth={2}
                      name="Nausea"
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>

            {/* Symptom History Table */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Recent Symptom History</h2>
              </div>
              {historyLoading ? (
                <div className="text-center py-8">
                  <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                </div>
              ) : symptomHistory.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Activity className="w-12 h-12 mx-auto mb-2 opacity-30" />
                  <p>No symptoms logged yet</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {symptomHistory.map((symptom) => (
                    <div
                      key={symptom.id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <span className="text-sm font-medium text-gray-900">
                            {format(new Date(symptom.created_at), 'MMM d, yyyy')}
                          </span>
                          {symptom.timing && (
                            <span className="ml-3 text-xs text-gray-600">
                              Time: {symptom.timing}
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-gray-500">
                          Logged: {format(new Date(symptom.created_at), 'h:mm a')}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-4 mb-3">
                        <div>
                          <div className="flex items-center gap-1 mb-1">
                            <span className="text-xs text-gray-600">Breathlessness</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${symptom.breathlessness >= 4 ? 'text-red-600 bg-red-100' : symptom.breathlessness >= 2 ? 'text-yellow-600 bg-yellow-100' : 'text-green-600 bg-green-100'}`}>
                              {symptom.breathlessness}
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="flex items-center gap-1 mb-1">
                            <span className="text-xs text-gray-600">Fatigue</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${symptom.fatigue >= 4 ? 'text-red-600 bg-red-100' : symptom.fatigue >= 2 ? 'text-yellow-600 bg-yellow-100' : 'text-green-600 bg-green-100'}`}>
                              {symptom.fatigue}
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="flex items-center gap-1 mb-1">
                            <span className="text-xs text-gray-600">Nausea</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${symptom.nausea >= 4 ? 'text-red-600 bg-red-100' : symptom.nausea >= 2 ? 'text-yellow-600 bg-yellow-100' : 'text-green-600 bg-green-100'}`}>
                              {symptom.nausea}
                            </span>
                          </div>
                        </div>
                      </div>
                      {symptom.notes && (
                        <div className="bg-gray-50 rounded p-2 mt-2">
                          <p className="text-xs text-gray-600 font-medium mb-1">Notes:</p>
                          <p className="text-sm text-gray-700">{symptom.notes}</p>
                        </div>
                      )}
                      {(symptom.breathlessness >= 4 || symptom.fatigue >= 4 || symptom.nausea >= 4) && (
                        <div className="flex items-center gap-2 mt-2 text-xs text-red-600">
                          <span className="font-medium">High severity warning issued</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Medication Adherence */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Pill className="w-5 h-5 text-green-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">
                  Medication Adherence
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-sm text-blue-600 font-medium">Total Logs</p>
                  <p className="text-2xl font-bold text-blue-900">{stats.total}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-sm text-green-600 font-medium">Taken</p>
                  <p className="text-2xl font-bold text-green-900">{stats.taken}</p>
                </div>
                <div className="bg-red-50 rounded-lg p-4">
                  <p className="text-sm text-red-600 font-medium">Missed</p>
                  <p className="text-2xl font-bold text-red-900">{stats.missed}</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4">
                  <p className="text-sm text-purple-600 font-medium">Adherence Rate</p>
                  <p className="text-2xl font-bold text-purple-900">{stats.adherenceRate}%</p>
                </div>
              </div>

              {medicationLogs.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-2 px-3 text-sm font-semibold text-gray-700">
                          Date & Time
                        </th>
                        <th className="text-left py-2 px-3 text-sm font-semibold text-gray-700">
                          Medication
                        </th>
                        <th className="text-left py-2 px-3 text-sm font-semibold text-gray-700">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {medicationLogs.slice(0, 10).map((log) => (
                        <tr key={log.id} className="border-b border-gray-100">
                          <td className="py-3 px-3 text-sm text-gray-600">
                            {format(new Date(log.taken_at), 'MMM dd, yyyy HH:mm')}
                          </td>
                          <td className="py-3 px-3 text-sm text-gray-900">
                            {log.medications?.name || 'Unknown'}
                          </td>
                          <td className="py-3 px-3">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                log.status === 'taken'
                                  ? 'bg-green-100 text-green-800'
                                  : log.status === 'missed'
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}
                            >
                              {log.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
