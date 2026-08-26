"use client";

import { useEffect, useState } from "react";
import { Stethoscope, Plus, Trash2, X, DollarSign, Building } from "lucide-react";
import { getDoctors, createDoctor, deleteDoctor, Doctor } from "@/lib/api";

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterSpec, setFilterSpec] = useState("");

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialization, setSpecialization] = useState("Cardiology");
  const [hospital, setHospital] = useState("");
  const [consultationFee, setConsultationFee] = useState("150.00");
  const [availableDays, setAvailableDays] = useState("Monday, Wednesday, Friday");
  const [timeSlots, setTimeSlots] = useState("09:00 AM - 12:00 PM, 02:00 PM - 05:00 PM");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, [filterSpec]);

  async function fetchData() {
    setLoading(true);
    try {
      const data = await getDoctors(filterSpec);
      setDoctors(data);
    } catch (e) {
      console.error("Failed to fetch doctors", e);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createDoctor({
        name,
        email,
        phone,
        specialization,
        hospital,
        consultationFee: parseFloat(consultationFee),
        availableDays: availableDays.split(",").map((s) => s.trim()),
        timeSlots: timeSlots.split(",").map((s) => s.trim()),
        status: "ACTIVE",
      });
      setIsModalOpen(false);
      resetForm();
      fetchData();
    } catch (e) {
      alert("Error creating doctor record");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id?: string) {
    if (!id || !confirm("Delete this doctor document from MongoDB?")) return;
    try {
      await deleteDoctor(id);
      fetchData();
    } catch (e) {
      alert("Failed to delete doctor");
    }
  }

  function resetForm() {
    setName("");
    setEmail("");
    setPhone("");
    setSpecialization("Cardiology");
    setHospital("");
    setConsultationFee("150.00");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Doctor Directory</h1>
          <p className="text-sm text-slate-500">Non-Relational MongoDB Documents & Specializations</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-colors text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Doctor</span>
        </button>
      </div>

      {/* Specialization Filter */}
      <div className="flex items-center space-x-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-sm">
        <span className="font-medium text-slate-700">Filter Specialization:</span>
        <input
          type="text"
          value={filterSpec}
          onChange={(e) => setFilterSpec(e.target.value)}
          placeholder="e.g. Cardiology, Neurology"
          className="px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
        />
        {filterSpec && (
          <button onClick={() => setFilterSpec("")} className="text-xs text-sky-600 hover:underline">
            Clear
          </button>
        )}
      </div>

      {/* Doctor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-8 text-center text-slate-400">Loading doctor profiles...</div>
        ) : doctors.length === 0 ? (
          <div className="col-span-full py-8 text-center text-slate-400">
            No doctor records found in MongoDB. Click &quot;Add Doctor&quot; to insert one.
          </div>
        ) : (
          doctors.map((doc) => (
            <div key={doc.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3 relative hover:shadow-md transition-shadow">
              <button
                onClick={() => handleDelete(doc.id)}
                className="absolute top-4 right-4 text-slate-400 hover:text-red-600"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <div className="flex items-start space-x-3">
                <div className="p-3 bg-sky-50 text-sky-600 rounded-lg">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{doc.name}</h3>
                  <span className="inline-block bg-sky-100 text-sky-800 text-xs font-semibold px-2 py-0.5 rounded mt-1">
                    {doc.specialization}
                  </span>
                </div>
              </div>

              <div className="space-y-1 text-xs text-slate-600 border-t border-slate-100 pt-3">
                <div className="flex items-center space-x-1">
                  <Building className="w-3.5 h-3.5 text-slate-400" />
                  <span>{doc.hospital || "General Hospital"}</span>
                </div>
                <div className="flex items-center space-x-1 font-semibold text-emerald-600">
                  <DollarSign className="w-3.5 h-3.5" />
                  <span>Fee: ${doc.consultationFee}</span>
                </div>
              </div>

              {doc.availableDays && doc.availableDays.length > 0 && (
                <div className="text-xs text-slate-500 border-t border-slate-100 pt-2">
                  <span className="font-medium text-slate-700">Days: </span>
                  {doc.availableDays.join(", ")}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Modal Dialog */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-lg text-slate-900">Add Doctor Profile (MongoDB)</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Doctor Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    placeholder="Dr. Sarah Connor"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    placeholder="sarah@clinic.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Phone</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    placeholder="+1 555-0288"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Specialization</label>
                  <input
                    type="text"
                    required
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    placeholder="Cardiology, Pediatrics..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Hospital / Clinic</label>
                  <input
                    type="text"
                    value={hospital}
                    onChange={(e) => setHospital(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    placeholder="Central Medical Hospital"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Fee ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={consultationFee}
                    onChange={(e) => setConsultationFee(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Available Days (comma separated)</label>
                <input
                  type="text"
                  value={availableDays}
                  onChange={(e) => setAvailableDays(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 rounded-lg bg-sky-600 text-white font-medium hover:bg-sky-700 disabled:opacity-50"
                >
                  {submitting ? "Saving..." : "Save Doctor"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
