import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getSourceAnalytics } from './api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area, Legend } from 'recharts';

export default function AnalyticsDashboard() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['sourceAnalytics'],
    queryFn: getSourceAnalytics,
  });

  if (isLoading) {
    return <div className="flex items-center justify-center h-96 text-emerald-400 font-bold text-xl animate-pulse">Loading Analytics...</div>;
  }

  if (error || !data || data.status !== 'success') {
    return <div className="flex items-center justify-center h-96 text-red-400 font-bold">Error loading analytics. Is the backend running?</div>;
  }

  const { summary, students } = data.data;

  const avgData = [
    { subject: 'Maths', average: summary.avg_maths, fill: '#3b82f6' }, // blue-500
    { subject: 'Science', average: summary.avg_science, fill: '#10b981' }, // emerald-500
    { subject: 'English', average: summary.avg_english, fill: '#f59e0b' }, // amber-500
  ];

  return (
    <div className="space-y-8 animate-slide-up">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <KPICard title="Total Students" value={summary.total_students} color="text-purple-400" />
        <KPICard title="Avg Maths" value={`${summary.avg_maths}%`} color="text-blue-400" />
        <KPICard title="Avg Science" value={`${summary.avg_science}%`} color="text-emerald-400" />
        <KPICard title="Avg English" value={`${summary.avg_english}%`} color="text-amber-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
          <h3 className="text-xl font-bold mb-6 text-slate-200">Average Scores by Subject</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={avgData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="subject" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" domain={[0, 100]} />
                <Tooltip 
                  cursor={{fill: 'rgba(255, 255, 255, 0.05)'}} 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} 
                />
                <Bar dataKey="average" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
          <h3 className="text-xl font-bold mb-6 text-slate-200">Individual Student Performance</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={students}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} 
                />
                <Legend />
                <Area type="monotone" dataKey="maths" stroke="#3b82f6" fillOpacity={0.2} fill="#3b82f6" />
                <Area type="monotone" dataKey="science" stroke="#10b981" fillOpacity={0.2} fill="#10b981" />
                <Area type="monotone" dataKey="english" stroke="#f59e0b" fillOpacity={0.2} fill="#f59e0b" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function KPICard({ title, value, color }) {
  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg flex flex-col items-center justify-center text-center hover:bg-slate-750 transition-colors">
      <h4 className="text-slate-400 font-medium mb-2">{title}</h4>
      <p className={`text-4xl font-black ${color}`}>{value}</p>
    </div>
  );
}
