import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { 
  LayoutDashboard, 
  Users, 
  Stethoscope, 
  CalendarCheck, 
  Activity,
  Server
} from "lucide-react";

export const metadata: Metadata = {
  title: "HealthCare ECA Platform",
  description: "IJSE ITS 2130 Enterprise Cloud Architecture Management Console",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 text-slate-900 min-h-screen flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-slate-900 text-slate-100 flex flex-col border-r border-slate-800">
          <div className="p-5 flex items-center space-x-3 border-b border-slate-800">
            <div className="p-2 bg-indigo-600 rounded-lg">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">HealthCare ECA</h1>
              <p className="text-xs text-slate-400">ITS 2130 Enterprise Cloud</p>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            <Link 
              href="/dashboard" 
              className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <LayoutDashboard className="w-5 h-5 text-indigo-400" />
              <span className="text-sm font-medium">Dashboard</span>
            </Link>
            <Link 
              href="/patients" 
              className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <Users className="w-5 h-5 text-emerald-400" />
              <span className="text-sm font-medium">Patients</span>
            </Link>
            <Link 
              href="/doctors" 
              className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <Stethoscope className="w-5 h-5 text-sky-400" />
              <span className="text-sm font-medium">Doctors</span>
            </Link>
            <Link 
              href="/appointments" 
              className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <CalendarCheck className="w-5 h-5 text-amber-400" />
              <span className="text-sm font-medium">Appointments</span>
            </Link>
          </nav>

          <div className="p-4 border-t border-slate-800">
            <div className="flex items-center space-x-2 text-xs text-slate-400">
              <Server className="w-4 h-4 text-emerald-500" />
              <span>Gateway: API Port 8080</span>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-h-screen">
          {/* Header */}
          <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-800">Clinic & Health Architecture Console</h2>
            <div className="flex items-center space-x-4">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                GCP Active
              </span>
              <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">
                EC
              </div>
            </div>
          </header>

          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
