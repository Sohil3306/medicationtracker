import { useState, useEffect } from 'react'
import { useAuth } from '../AuthContext'
import { supabase } from '../supabaseClient'
import { Utensils, Lightbulb } from 'lucide-react'

export default function DietSuggestion() {
  const { profile } = useAuth()
  const [suggestion, setSuggestion] = useState('')
  const [loading, setLoading] = useState(true)
  const [patientDetails, setPatientDetails] = useState(null)
  const [recentSymptom, setRecentSymptom] = useState(null)

  useEffect(() => {
    fetchDataAndGenerateSuggestion()
  }, [])

  const fetchDataAndGenerateSuggestion = async () => {
    try {
      // Fetch patient details
      const { data: details, error: detailsError } = await supabase
        .from('patient_details')
        .select('*')
        .eq('id', profile.id)
        .single()

      if (detailsError) throw detailsError
      setPatientDetails(details)

      // Fetch most recent symptom log
      const { data: symptoms, error: symptomsError } = await supabase
        .from('symptoms')
        .select('*')
        .eq('patient_id', profile.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .single()

      if (!symptomsError && symptoms) {
        setRecentSymptom(symptoms)
      }

      // Generate suggestion based on data
      generateSuggestion(details, symptoms)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const generateSuggestion = (details, symptom) => {
    let suggestions = []

    // Check nausea level
    if (symptom && symptom.nausea >= 3) {
      suggestions.push('🍞 Bland Foods: Try toast, crackers, or plain rice to settle your stomach')
      suggestions.push('🍋 Ginger Tea: Can help reduce nausea')
      suggestions.push('🥤 Stay Hydrated: Small sips of water or clear fluids')
    } else {
      // High protein suggestions
      suggestions.push('🥚 High Protein: Eggs, dal, paneer for energy and recovery')
      suggestions.push('🥗 Fresh Vegetables: Spinach, carrots, broccoli for nutrients')
    }

    // Add dietary preference specific suggestions
    if (details?.dietary_preference === 'Vegetarian') {
      suggestions.push('🌰 Nuts & Seeds: Almonds, chia seeds for healthy fats')
    } else {
      suggestions.push('🐟 Lean Proteins: Fish, chicken for muscle maintenance')
    }

    // Add general recommendations
    suggestions.push('💧 Hydration: Drink 8-10 glasses of water daily')
    
    if (symptom && symptom.fatigue >= 3) {
      suggestions.push('🍌 Energy Boost: Bananas, dates for quick energy')
    }

    setSuggestion(suggestions.join('\n'))
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
          <Utensils className="w-5 h-5 text-orange-600" />
        </div>
        <h2 className="text-xl font-bold text-gray-900">Diet Suggestions</h2>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : (
        <div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4 flex gap-3">
            <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-900">
              <p className="font-medium mb-1">Personalized recommendations based on your symptoms</p>
              {patientDetails?.dietary_preference && (
                <p className="text-blue-700">
                  Dietary Preference: {patientDetails.dietary_preference}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            {suggestion.split('\n').map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
              >
                <div className="text-lg">{item.split(':')[0]}</div>
                <div className="flex-1 text-sm text-gray-700">
                  {item.split(':').slice(1).join(':')}
                </div>
              </div>
            ))}
          </div>

          {recentSymptom && recentSymptom.nausea >= 4 && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
              ⚠️ High nausea detected. Stick to small, frequent meals and avoid spicy or greasy foods.
            </div>
          )}
        </div>
      )}
    </div>
  )
}
