import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'
import { Pill, Plus, Edit2, Trash2, X, Check } from 'lucide-react'

export default function MedicationManager({ patientId, patientName }) {
  const [medications, setMedications] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingMed, setEditingMed] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    frequency: ''
  })

  // Common lung cancer medications
  const commonMedications = [
    { name: 'Carboplatin', dosage: '300mg', frequency: 'Once every 3 weeks' },
    { name: 'Cisplatin', dosage: '75mg/m²', frequency: 'Once every 3 weeks' },
    { name: 'Pemetrexed', dosage: '500mg/m²', frequency: 'Once every 3 weeks' },
    { name: 'Paclitaxel', dosage: '200mg/m²', frequency: 'Weekly' },
    { name: 'Osimertinib', dosage: '80mg', frequency: 'Once daily' },
    { name: 'Erlotinib', dosage: '150mg', frequency: 'Once daily' },
    { name: 'Bevacizumab', dosage: '15mg/kg', frequency: 'Once every 3 weeks' },
    { name: 'Nivolumab', dosage: '240mg', frequency: 'Every 2 weeks' },
    { name: 'Pembrolizumab', dosage: '200mg', frequency: 'Every 3 weeks' },
    { name: 'Atezolizumab', dosage: '1200mg', frequency: 'Every 3 weeks' },
  ]

  useEffect(() => {
    fetchMedications()
    
    // Set up real-time subscription
    const channel = supabase
      .channel('medications_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'medications',
          filter: `patient_id=eq.${patientId}`
        },
        (payload) => {
          console.log('Medication change detected:', payload)
          fetchMedications()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [patientId])

  const fetchMedications = async () => {
    try {
      const { data, error } = await supabase
        .from('medications')
        .select('*')
        .eq('patient_id', patientId)
        .order('created_at', { ascending: false })

      if (error) throw error
      setMedications(data || [])
    } catch (error) {
      console.error('Error fetching medications:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddMedication = async (e) => {
    e.preventDefault()
    try {
      const { error } = await supabase
        .from('medications')
        .insert([
          {
            patient_id: patientId,
            name: formData.name,
            dosage: formData.dosage,
            frequency: formData.frequency
          }
        ])

      if (error) throw error

      setFormData({ name: '', dosage: '', frequency: '' })
      setShowAddForm(false)
      fetchMedications()
    } catch (error) {
      console.error('Error adding medication:', error)
      alert('Failed to add medication')
    }
  }

  const handleUpdateMedication = async (e) => {
    e.preventDefault()
    try {
      const { error } = await supabase
        .from('medications')
        .update({
          name: formData.name,
          dosage: formData.dosage,
          frequency: formData.frequency
        })
        .eq('id', editingMed.id)

      if (error) throw error

      setFormData({ name: '', dosage: '', frequency: '' })
      setEditingMed(null)
      fetchMedications()
    } catch (error) {
      console.error('Error updating medication:', error)
      alert('Failed to update medication')
    }
  }

  const handleDeleteMedication = async (medId) => {
    if (!confirm('Are you sure you want to delete this medication?')) return

    try {
      const { error } = await supabase
        .from('medications')
        .delete()
        .eq('id', medId)

      if (error) throw error
      fetchMedications()
    } catch (error) {
      console.error('Error deleting medication:', error)
      alert('Failed to delete medication')
    }
  }

  const handleQuickAdd = (med) => {
    setFormData(med)
    setShowAddForm(true)
  }

  const startEdit = (med) => {
    setEditingMed(med)
    setFormData({
      name: med.name,
      dosage: med.dosage,
      frequency: med.frequency
    })
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Pill className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Medication Management</h2>
            <p className="text-sm text-gray-600">Managing medications for {patientName}</p>
          </div>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition"
        >
          <Plus className="w-4 h-4" />
          Add Medication
        </button>
      </div>

      {/* Quick Add from Common Medications */}
      {!showAddForm && medications.length === 0 && (
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Quick Add Common Lung Cancer Medications:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {commonMedications.map((med, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickAdd(med)}
                className="text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition border border-blue-200"
              >
                <div className="font-medium text-gray-900">{med.name}</div>
                <div className="text-xs text-gray-600">
                  {med.dosage} • {med.frequency}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Add/Edit Form */}
      {(showAddForm || editingMed) && (
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">
              {editingMed ? 'Edit Medication' : 'Add New Medication'}
            </h3>
            <button
              onClick={() => {
                setShowAddForm(false)
                setEditingMed(null)
                setFormData({ name: '', dosage: '', frequency: '' })
              }}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <form onSubmit={editingMed ? handleUpdateMedication : handleAddMedication} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Medication Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                placeholder="e.g., Carboplatin"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Dosage
              </label>
              <input
                type="text"
                value={formData.dosage}
                onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                placeholder="e.g., 500mg"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Frequency
              </label>
              <select
                value={formData.frequency}
                onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                required
              >
                <option value="">Select frequency</option>
                <option value="Once daily">Once daily</option>
                <option value="Twice daily">Twice daily</option>
                <option value="Three times daily">Three times daily</option>
                <option value="Every morning">Every morning</option>
                <option value="Every night">Every night</option>
                <option value="Weekly">Weekly</option>
                <option value="Every 2 weeks">Every 2 weeks</option>
                <option value="Every 3 weeks">Every 3 weeks</option>
                <option value="As needed">As needed</option>
              </select>
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white py-2 rounded-lg transition"
              >
                <Check className="w-4 h-4" />
                {editingMed ? 'Update' : 'Add'} Medication
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false)
                  setEditingMed(null)
                  setFormData({ name: '', dosage: '', frequency: '' })
                }}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Medications List */}
      {loading ? (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : medications.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <Pill className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No medications added yet</p>
          <p className="text-sm mt-1">Click "Add Medication" or choose from common medications above</p>
        </div>
      ) : (
        <div className="space-y-3">
          {medications.map((med) => (
            <div
              key={med.id}
              className="border border-gray-200 rounded-lg p-4 hover:border-primary/50 transition"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{med.name}</h3>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                    <span>💊 {med.dosage}</span>
                    <span>🕐 {med.frequency}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(med)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteMedication(med.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
