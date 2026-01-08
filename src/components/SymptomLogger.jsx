import { useState, useEffect } from 'react'
import { useAuth } from '../AuthContext'
import { supabase } from '../supabaseClient'
import { Activity, AlertCircle, Wind, Zap, AlertTriangle, History, Calendar } from 'lucide-react'
import { format } from 'date-fns'

export default function SymptomLogger({ onSymptomLogged }) {
  const { profile } = useAuth()
  const [breathlessness, setBreathlessness] = useState(0)
  const [fatigue, setFatigue] = useState(0)
  const [nausea, setNausea] = useState(0)
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [showAlert, setShowAlert] = useState(false)
  const [success, setSuccess] = useState(false)
  const [symptomHistory, setSymptomHistory] = useState([])
  const [showHistory, setShowHistory] = useState(false)
  const [historyLoading, setHistoryLoading] = useState(false)
  const [todayEntry, setTodayEntry] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [timing, setTiming] = useState('')

  // Set timing to current time if not editing and no timing set
  useEffect(() => {
    if (!isEditing && !timing) {
      const now = new Date()
      const pad = (n) => n.toString().padStart(2, '0')
      setTiming(`${pad(now.getHours())}:${pad(now.getMinutes())}`)
    }
  }, [isEditing, timing])

  useEffect(() => {
    checkTodayEntry()
  }, [])

  useEffect(() => {
    if (showHistory) {
      fetchSymptomHistory()
    }
  }, [showHistory])

  const checkTodayEntry = async () => {
    try {
      const today = new Date().toISOString().split('T')[0]
      const { data, error } = await supabase
        .from('symptoms')
        .select('*')
        .eq('patient_id', profile.id)
        .gte('created_at', `${today}T00:00:00`)
        .lte('created_at', `${today}T23:59:59`)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle()

      if (error && error.code !== 'PGRST116') throw error
      
      if (data) {
        setTodayEntry(data)
        setBreathlessness(data.breathlessness)
        setFatigue(data.fatigue)
        setNausea(data.nausea)
        setNotes(data.notes || '')
        setTiming(data.timing || '')
        setIsEditing(true)
      }
    } catch (error) {
      console.error('Error checking today entry:', error)
    }
  }

  const fetchSymptomHistory = async () => {
    setHistoryLoading(true)
    try {
      const { data, error } = await supabase
        .from('symptoms')
        .select('*')
        .eq('patient_id', profile.id)
        .order('created_at', { ascending: false })
        .limit(10)

      if (error) throw error
      setSymptomHistory(data || [])
    } catch (error) {
      console.error('Error fetching symptom history:', error)
    } finally {
      setHistoryLoading(false)
    }
  }

  // Manual refresh for symptom history
  const handleRefreshHistory = () => {
    fetchSymptomHistory()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!timing) {
      alert('Please enter the time of symptoms')
      return
    }
    
    setLoading(true)
    setShowAlert(false)
    setSuccess(false)

    try {
      const symptomData = {
        patient_id: profile.id,
        breathlessness,
        fatigue,
        nausea,
        notes,
        timing,
      }

      let result
      if (todayEntry) {
        // Update existing entry
        result = await supabase
          .from('symptoms')
          .update(symptomData)
          .eq('id', todayEntry.id)
      } else {
        // Insert new entry
        result = await supabase
          .from('symptoms')
          .insert([symptomData])
      }

      if (result.error) throw result.error

      // Check for high severity
      if (breathlessness >= 4 || fatigue >= 4 || nausea >= 4) {
        setShowAlert(true)
      }

      setSuccess(true)
      
      // Refresh today's entry
      await checkTodayEntry()
      // Always refresh history after submit
      fetchSymptomHistory()

      if (onSymptomLogged) {
        onSymptomLogged()
      }
    } catch (error) {
      console.error('Error logging symptoms:', error)
      alert('Failed to log symptoms')
    } finally {
      setLoading(false)
    }
  }

  const SymptomSlider = ({ label, value, onChange, icon: Icon, color }) => (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          <Icon className={`w-4 h-4 ${color}`} />
          {label}
        </label>
        <span className={`text-lg font-bold ${value >= 4 ? 'text-red-600' : 'text-gray-900'}`}>
          {value}
        </span>
      </div>
      <input
        type="range"
        min="0"
        max="5"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
      />
      <div className="flex justify-between text-xs text-gray-500 mt-1">
        <span>None</span>
        <span>Severe</span>
      </div>
    </div>
  )

  const getSeverityColor = (value) => {
    if (value >= 4) return 'text-red-600 bg-red-100'
    if (value >= 2) return 'text-yellow-600 bg-yellow-100'
    return 'text-green-600 bg-green-100'
  }

  const getSeverityLabel = (value) => {
    if (value === 0) return 'None'
    if (value <= 2) return 'Mild'
    if (value === 3) return 'Moderate'
    return 'Severe'
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <Activity className="w-5 h-5 text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Symptom Logger</h2>
        </div>
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="flex items-center gap-2 px-4 py-2 text-primary hover:bg-primary/10 rounded-lg transition text-sm font-medium"
        >
          <History className="w-4 h-4" />
          {showHistory ? 'Hide History' : 'View History'}
        </button>
      </div>

      {showHistory && (
        <div className="mb-6 border-t pt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Symptom History
            </h3>
            <button
              onClick={handleRefreshHistory}
              className="px-3 py-1 text-xs bg-primary text-white rounded hover:bg-primary/90"
            >
              Refresh
            </button>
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
                        <Wind className="w-3 h-3 text-blue-600" />
                        <span className="text-xs text-gray-600">Breathlessness</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(symptom.breathlessness)}`}>
                          {symptom.breathlessness}
                        </span>
                        <span className="text-xs text-gray-500">
                          {getSeverityLabel(symptom.breathlessness)}
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 mb-1">
                        <Zap className="w-3 h-3 text-yellow-600" />
                        <span className="text-xs text-gray-600">Fatigue</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(symptom.fatigue)}`}>
                          {symptom.fatigue}
                        </span>
                        <span className="text-xs text-gray-500">
                          {getSeverityLabel(symptom.fatigue)}
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 mb-1">
                        <AlertCircle className="w-3 h-3 text-purple-600" />
                        <span className="text-xs text-gray-600">Nausea</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(symptom.nausea)}`}>
                          {symptom.nausea}
                        </span>
                        <span className="text-xs text-gray-500">
                          {getSeverityLabel(symptom.nausea)}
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
                      <AlertTriangle className="w-3 h-3" />
                      <span className="font-medium">High severity warning issued</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showAlert && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-red-900">High Severity Detected</h3>
            <p className="text-sm text-red-700 mt-1">
              Your symptoms indicate high severity. Please contact your doctor immediately.
            </p>
          </div>
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 text-green-700">
          ✓ Symptoms {isEditing ? 'updated' : 'logged'} successfully
        </div>
      )}

      {isEditing && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-blue-900">Editing Today's Entry</h3>
            <p className="text-sm text-blue-700 mt-1">
              You can only log symptoms once per day. Update the values if your symptoms have changed.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Time of Symptoms <span className="text-red-500">*</span>
          </label>
          <input
            type="time"
            value={timing}
            onChange={(e) => setTiming(e.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
          />
        </div>

        <SymptomSlider
          label="Breathlessness"
          value={breathlessness}
          onChange={setBreathlessness}
          icon={Wind}
          color="text-blue-600"
        />

        <SymptomSlider
          label="Fatigue"
          value={fatigue}
          onChange={setFatigue}
          icon={Zap}
          color="text-yellow-600"
        />

        <SymptomSlider
          label="Nausea"
          value={nausea}
          onChange={setNausea}
          icon={AlertCircle}
          color="text-purple-600"
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Additional Notes (Optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
            placeholder="Any additional symptoms or observations..."
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (isEditing ? 'Updating...' : 'Logging...') : (isEditing ? 'Update Symptoms' : 'Log Symptoms')}
        </button>
      </form>
    </div>
  )
}
