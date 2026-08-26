"use client";

import { useEffect, useState } from "react";
import { 
  Users, 
  Stethoscope, 
  CalendarCheck, 
  HardDrive, 
  Database, 
  Server,
  Cloud,
  CheckCircle2
} from "lucide-react";
import { getPatients, getDoctors, getAppointments } from "@/lib/api";

export default function DashboardPage() {
  const [counts, setCounts] = useState({ patients: 0, doctors: 0, appointments: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const [p, d, a] = await Promise.all([
          getPatients().catch(() => []),
          getDoctors().catch(() => []),
          getAppointments().catch(() => []),
        ]);
        setCounts({ patients: p.length, doctors: d.length, appointments: a.length });
      } catch (err) {
        console.error("Error loading stats:", err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">System Dashboard</h1>
        <p className="text-sm text-slate-500">Real-time stats across microservice topology & GCP infrastructure</p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Total Patients</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">{loading ? "..." : counts.patients}</h3>
            <span className="inline-flex items-center text-xs text-emerald-600 mt-2 font-medium">
              Relational DB (Postgres/H2)
            </span>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <Users className="w-8 h-8" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Active Doctors</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">{loading ? "..." : counts.doctors}</h3>
            <span className="inline-flex items-center text-xs text-sky-600 mt-2 font-medium">
              Non-Relational (MongoDB)
            </span>
          </div>
          <div className="p-3 bg-sky-50 text-sky-600 rounded-lg">
            <Stethoscope className="w-8 h-8" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Appointments</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">{loading ? "..." : counts.appointments}</h3>
            <span className="inline-flex items-center text-xs text-amber-600 mt-2 font-medium">
              Inter-Service RestClient
            </span>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <CalendarCheck className="w-8 h-8" />
          </div>
        </div>
      </div>

      {/* Cloud Architecture Topology Status */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Server className="w-5 h-5 text-indigo-600" />
          Microservice Topology & Cloud Integration Status
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-lg border border-slate-100 bg-slate-50 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">CONFIG SERVER</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-sm font-bold text-slate-800">Port 8888</p>
            <p className="text-xs text-slate-500">Native File Configs</p>
          </div>

          <div className="p-4 rounded-lg border border-slate-100 bg-slate-50 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">SERVICE REGISTRY</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-sm font-bold text-slate-800">Port 8761</p>
            <p className="text-xs text-slate-500">Eureka Service Registry</p>
          </div>

          <div className="p-4 rounded-lg border border-slate-100 bg-slate-50 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">API GATEWAY</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-sm font-bold text-slate-800">Port 8080</p>
            <p className="text-xs text-slate-500">Spring Cloud Gateway</p>
          </div>

          <div className="p-4 rounded-lg border border-slate-100 bg-slate-50 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">GCP STORAGE</span>
              <HardDrive className="w-4 h-4 text-indigo-500" />
            </div>
            <p className="text-sm font-bold text-slate-800">GCS Bucket</p>
            <p className="text-xs text-slate-500">healthcare-eca-patient-files</p>
          </div>
        </div>
      </div>
    </div>
  );
}
