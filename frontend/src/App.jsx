import React, { useState } from 'react';
import { QueryClient, QueryClientProvider, useMutation, useQuery } from '@tanstack/react-query';
import { insertStudent, extractData, transformData, loadData, getReports } from './api';
import { CheckCircle2, X, BarChart3, Workflow } from 'lucide-react';
import AnalyticsDashboard from './AnalyticsDashboard';
import './index.css';

const queryClient = new QueryClient();

function ETLPipeline() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({ student_name: "", maths: 0, science: 0, english: 0 });
  const [rawData, setRawData] = useState([]);
  const [transformedData, setTransformedData] = useState([]);
  const [loadMessage, setLoadMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  const insertMutation = useMutation({
    mutationFn: insertStudent,
    onSuccess: () => {
      setShowToast(true);
      setFormData({ student_name: "", maths: 0, science: 0, english: 0 });
      setTimeout(() => setShowToast(false), 4000);
    },
  });

  const handleExtract = async () => {
    const res = await extractData();
    setRawData(res.data);
    setStep(1);
  };

  const handleTransform = async () => {
    const res = await transformData(rawData);
    setTransformedData(res.data);
    setStep(2);
  };

  const handleLoad = async () => {
    const res = await loadData(transformedData);
    setLoadMessage(res.message);
    setStep(3);
  };

  const { data: reports, refetch } = useQuery({
    queryKey: ['reports'],
    queryFn: getReports,
    enabled: step === 4,
  });

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Manual Insert Form */}
      <section className="p-6 bg-slate-800 rounded-xl shadow-lg border border-slate-700">
        <h2 className="text-xl font-bold mb-4 text-emerald-400">Manual Data Entry (school_source)</h2>
        <div className="flex gap-4">
          <input className="px-4 py-2 rounded bg-slate-900 border border-slate-700 flex-1" placeholder="Name" value={formData.student_name} onChange={e => setFormData({...formData, student_name: e.target.value})} />
          <input className="px-4 py-2 rounded bg-slate-900 border border-slate-700 w-24" type="number" placeholder="Maths" onChange={e => setFormData({...formData, maths: parseInt(e.target.value)})} />
          <input className="px-4 py-2 rounded bg-slate-900 border border-slate-700 w-24" type="number" placeholder="Science" onChange={e => setFormData({...formData, science: parseInt(e.target.value)})} />
          <input className="px-4 py-2 rounded bg-slate-900 border border-slate-700 w-24" type="number" placeholder="English" onChange={e => setFormData({...formData, english: parseInt(e.target.value)})} />
          <button className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 font-bold rounded transition-colors" onClick={() => insertMutation.mutate(formData)}>Insert</button>
        </div>
      </section>

      {/* Pipeline Controls */}
      <div className="flex gap-4 justify-between bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-lg relative overflow-hidden">
        <button className={`flex-1 py-3 font-bold rounded transition-all duration-300 ${step >= 0 ? 'bg-blue-600 hover:bg-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.4)] scale-100' : 'bg-slate-700 text-slate-500 cursor-not-allowed scale-95'}`} onClick={handleExtract}>1. Extract Data</button>
        <button className={`flex-1 py-3 font-bold rounded transition-all duration-300 ${step >= 1 && rawData.length > 0 ? 'bg-indigo-600 hover:bg-indigo-500 shadow-[0_0_15px_rgba(79,70,229,0.4)] scale-100' : 'bg-slate-700 text-slate-500 cursor-not-allowed scale-95'}`} onClick={handleTransform} disabled={step < 1 || rawData.length === 0}>2. Transform Data</button>
        <button className={`flex-1 py-3 font-bold rounded transition-all duration-300 ${step >= 2 ? 'bg-purple-600 hover:bg-purple-500 shadow-[0_0_15px_rgba(147,51,234,0.4)] scale-100' : 'bg-slate-700 text-slate-500 cursor-not-allowed scale-95'}`} onClick={handleLoad} disabled={step < 2}>3. Load Data</button>
        <button className={`flex-1 py-3 font-bold rounded transition-all duration-300 ${step >= 3 ? 'bg-pink-600 hover:bg-pink-500 shadow-[0_0_15px_rgba(219,39,119,0.4)] scale-100' : 'bg-slate-700 text-slate-500 cursor-not-allowed scale-95'}`} onClick={() => { setStep(4); refetch(); }} disabled={step < 3}>4. View DWH Reports</button>
      </div>

      {/* Data Display */}
      <section className="bg-slate-800 rounded-xl shadow-lg border border-slate-700 overflow-hidden min-h-[400px]">
        {step === 0 && <div className="flex items-center justify-center h-full p-20 text-slate-500 italic">Click 'Extract Data' to begin the pipeline.</div>}
        
        {step === 1 && (
            <div className="p-6 animate-slide-up">
              <h3 className="text-xl font-bold mb-4 text-blue-400">Extracted Raw Data <span className="text-sm font-normal text-slate-400">(from school_source)</span></h3>
              {rawData.length === 0 ? (
                <div className="text-center p-10 bg-slate-900 rounded-xl border border-blue-500/30">
                  <p className="text-blue-400 font-bold text-xl mb-2">No New Data to Extract!</p>
                  <p className="text-slate-400">All source records are already safely loaded into your Data Warehouse.</p>
                  <p className="text-slate-500 text-sm mt-2">Insert a new student using the form above to see the incremental load in action.</p>
                </div>
              ) : (
                <table className="w-full text-left">
                  <thead className="bg-slate-900 border-b border-slate-700">
                    <tr><th className="p-3">ID</th><th className="p-3">Name</th><th className="p-3">Maths</th><th className="p-3">Science</th><th className="p-3">English</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    {rawData.map(r => <tr key={r.id} className="hover:bg-slate-700/50"><td className="p-3">{r.id}</td><td className="p-3">{r.student_name}</td><td className="p-3">{r.maths}</td><td className="p-3">{r.science}</td><td className="p-3">{r.english}</td></tr>)}
                  </tbody>
                </table>
              )}
            </div>
          )}

        {step === 2 && (
          <div className="p-6 animate-slide-up">
            <h3 className="text-xl font-bold mb-4 text-indigo-400">Transformed Preview <span className="text-sm font-normal text-slate-400">(Calculated in Memory)</span></h3>
            <table className="w-full text-left">
              <thead className="bg-slate-900 border-b border-slate-700">
                <tr><th className="p-3">ID</th><th className="p-3">Name</th><th className="p-3">Total</th><th className="p-3">Percentage</th><th className="p-3">Grade</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {transformedData.map(r => <tr key={r.student_id} className="hover:bg-slate-700/50"><td className="p-3">{r.student_id}</td><td className="p-3">{r.student_name}</td><td className="p-3">{r.total}</td><td className="p-3">{r.percentage.toFixed(2)}%</td><td className="p-3 font-bold text-yellow-400">{r.grade}</td></tr>)}
              </tbody>
            </table>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col items-center justify-center h-[400px] text-center animate-slide-up">
            <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mb-4 shadow-[0_0_15px_rgba(168,85,247,0.5)]">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h3 className="text-2xl font-bold text-purple-400">{loadMessage}</h3>
            <p className="text-slate-400 mt-2">Data has been successfully written to school_dwh.student_report.</p>
          </div>
        )}

        {step === 4 && reports?.data && (
          <div className="p-6 animate-slide-up">
            <h3 className="text-xl font-bold mb-4 text-pink-400">Final Data Warehouse Report <span className="text-sm font-normal text-slate-400">(from school_dwh)</span></h3>
            <table className="w-full text-left">
              <thead className="bg-slate-900 border-b border-slate-700">
                <tr><th className="p-3">ID</th><th className="p-3">Name</th><th className="p-3">Total</th><th className="p-3">Percentage</th><th className="p-3">Grade</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {reports.data.map((r, i) => <tr key={i} className="hover:bg-slate-700/50"><td className="p-3">{r.student_id}</td><td className="p-3">{r.student_name}</td><td className="p-3">{r.total}</td><td className="p-3">{r.percentage.toFixed(2)}%</td><td className="p-3 font-bold text-yellow-400">{r.grade}</td></tr>)}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-8 right-8 bg-slate-800 border-l-4 border-emerald-500 shadow-[0_10px_30px_rgba(0,0,0,0.5)] p-4 rounded-lg flex items-start gap-4 animate-slide-up z-50 transition-all duration-300">
          <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-0.5" />
          <div className="pr-4">
            <h4 className="text-emerald-400 font-bold">Successfully Inserted!</h4>
            <p className="text-slate-300 text-sm mt-1">The student record has been added to school_source.</p>
          </div>
          <button onClick={() => setShowToast(false)} className="text-slate-500 hover:text-slate-300 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}

function AppContent() {
  const [activeTab, setActiveTab] = useState('etl'); // 'etl' or 'analytics'

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans">
      <div className="max-w-6xl mx-auto p-8">
        <header className="border-b border-slate-700 pb-6 mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              EduSync Visualizer
            </h1>
            <p className="text-slate-400 mt-2">Data Operations & Analytics</p>
          </div>
          
          <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700 shadow-inner">
            <button 
              onClick={() => setActiveTab('etl')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-md font-semibold transition-all duration-300 ${activeTab === 'etl' ? 'bg-slate-700 text-emerald-400 shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'}`}
            >
              <Workflow size={18} />
              ETL Pipeline
            </button>
            <button 
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-md font-semibold transition-all duration-300 ${activeTab === 'analytics' ? 'bg-slate-700 text-blue-400 shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'}`}
            >
              <BarChart3 size={18} />
              Analytics
            </button>
          </div>
        </header>

        {activeTab === 'etl' ? <ETLPipeline /> : <AnalyticsDashboard />}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
