import { useState, useEffect } from 'react'
import { useAuth } from '../AuthContext'
import { supabase } from '../supabaseClient'
import { Users, LogOut, Pill, Activity } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import PatientReport from '../components/PatientReport'
import MedicationManager from '../components/MedicationManager'

export default function DoctorDashboard() {
  const { profile, signOut } = useAuth()
  const navigate = useNavigate()
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [viewMode, setViewMode] = useState('list')

  useEffect(() => {
    fetchPatients()
  }, [])

  const fetchPatients = async () => {
    try {
      const { data: patientProfiles, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'patient')

      if (profileError) throw profileError

      const { data: patientDetails, error: detailsError } = await supabase
        .from('patient_details')
        .select('*')

      if (detailsError) {
        console.error('Error fetching patient details:', detailsError)
      }

      const mergedPatients = patientProfiles.map(profile => {
        const details = patientDetails?.find(d => d.id === profile.id) || {}
        return {
          ...details,
          id: profile.id,
          profiles: {
            id: profile.id,
            full_name: profile.full_name,
            email: profile.email
          }
        }
      })

      const filteredPatients = mergedPatients.filter(p => 
        !p.doctor_id || p.doctor_id === profile.id
      )

      setPatients(filteredPatients)
    } catch (error) {
      console.error('Error fetching patients:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSignOut = async () => {
    await signOut()
    navigate('/login')
  }

  if (selectedPatient && viewMode === 'report') {
    return (
      <PatientReport
        patient={selectedPatient}
        onBack={() => {
          setSelectedPatient(null)
          setViewMode('list')
        }}
      />
    )
  }

  if (selectedPatient && viewMode === 'medications') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <button
              onClick={() => {
                setSelectedPatient(null)
                setViewMode('list')
              }}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 mb-3"
            >
              <Activity className="w-4 h-4" />
              Back to Patients
            </button>
            <h1 className="text-2xl font-bold text-gray-900">
              Medication Management: {selectedPatient.profiles?.full_name}
            </h1>
          </div>
        </header>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <MedicationManager
            patientId={selectedPatient.id}
            patientName={selectedPatient.profiles?.full_name}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Dr. {profile?.full_name}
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
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">My Patients</h2>
              <p className="text-sm text-gray-600">
                {patients.length} patient{patients.length !== 1 ? 's' : ''} under your care
              </p>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : patients.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Users className="w-16 h-16 mx-auto mb-3 opacity-30" />
              <p className="text-lg font-medium">No patients assigned yet</p>
              <p className="text-sm mt-1">Patients will appear here when assigned to you</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Patient Name
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Email
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Cancer Type
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Treatment Stage
                    </th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map((patient) => (
                    <tr
                      key={patient.id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition"
                    >
                      <td className="py-4 px-4">
                        <div className="font-medium text-gray-900">
                          {patient.profiles?.full_name || 'Unknown'}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {patient.profiles?.email || 'N/A'}
                      </td>
                      <td className="py-4 px-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {patient.cancer_type || 'Not specified'}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-600">
                        {patient.treatment_stage || 'N/A'}
                      </td>
                      <td className="py-4 px-4 text-center">
                        <div className="flex gap-2 justify-center">
                          <button
                            onClick={() => {
                              setSelectedPatient(patient)
                              setViewMode('medications')
                            }}
                            className="inline-flex items-center gap-2 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition text-sm font-medium"
                          >
                            <Pill className="w-4 h-4" />
                            Medications
                          </button>
                          <button
                            onClick={() => {
                              setSelectedPatient(patient)
                              setViewMode('report')
                            }}
                            className="inline-flex items-center gap-2 px-3 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition text-sm font-medium"
                          >
                            <Activity className="w-4 h-4" />
                            View Report
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
