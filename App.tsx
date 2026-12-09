import React, { useState } from 'react';
import { 
  Shield, 
  Search, 
  AlertTriangle, 
  CheckCircle2, 
  User, 
  Mail, 
  Phone, 
  Globe, 
  Lock, 
  ExternalLink,
  Loader2,
  ChevronRight,
  PieChart as PieChartIcon,
  Fingerprint,
  Eye,
  ShieldCheck,
  History,
  Zap,
  Activity,
  UserX
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip,
  Legend
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { analyzeFootprint } from './services/geminiService';
import { PrivacyReport, FootprintResult, BreachInfo } from './types';
import { cn } from './lib/utils';
import ReactMarkdown from 'react-markdown';

export default function App() {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [report, setReport] = useState<PrivacyReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showRemovalGuide, setShowRemovalGuide] = useState(false);

  const trackerData = [
    { name: 'Third-party Cookies', status: 'Detected', risk: 'Medium' },
    { name: 'Browser Fingerprinting', status: 'Active', risk: 'High' },
    { name: 'IP Tracking', status: 'Active', risk: 'Medium' },
    { name: 'Canvas Fingerprinting', status: 'Not Detected', risk: 'Low' },
  ];

  const removalResources = [
    { name: 'Google My Activity', url: 'https://myactivity.google.com/', desc: 'Delete your search and location history.' },
    { name: 'Facebook Privacy Center', url: 'https://www.facebook.com/privacy/center/', desc: 'Manage who sees your posts and data.' },
    { name: 'OptOutPrescreen', url: 'https://www.optoutprescreen.com/', desc: 'Opt out of credit and insurance offers.' },
    { name: 'DMAchoice', url: 'https://www.dmachoice.org/', desc: 'Reduce direct mail marketing.' },
    { name: 'Data Broker Opt-out List', url: 'https://github.com/yaelwrites/Big-Ass-Data-Broker-Opt-Out-List', desc: 'Comprehensive list of data broker opt-out links.' },
  ];

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email && !username && !phone) {
      setError('Please provide at least one identifier to scan.');
      return;
    }

    setIsScanning(true);
    setError(null);
    setReport(null);

    try {
      const result = await analyzeFootprint({ email, username, phone });
      setReport(result);
    } catch (err) {
      console.error(err);
      setError('An error occurred during the scan. Please try again.');
    } finally {
      setIsScanning(false);
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'High': return 'text-red-500';
      case 'Medium': return 'text-amber-500';
      case 'Low': return 'text-emerald-500';
      default: return 'text-gray-500';
    }
  };

  const getRiskBg = (level: string) => {
    switch (level) {
      case 'High': return 'bg-red-50';
      case 'Medium': return 'bg-amber-50';
      case 'Low': return 'bg-emerald-50';
      default: return 'bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 font-sans selection:bg-indigo-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">Footprint</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-indigo-600 transition-colors">Dashboard</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Guide</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Settings</a>
          </nav>
          <button className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-full hover:bg-slate-800 transition-all shadow-sm">
            Get Protected
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Column: Input & Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                Discover Your <span className="text-indigo-600">Digital Footprint</span>
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                Scan the web to see what data is exposed, which accounts are linked to you, and how to reclaim your privacy.
              </p>
            </div>

            <form onSubmit={handleScan} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 space-y-6">
              <div className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Common Username"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="tel"
                    placeholder="Phone Number (Optional)"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              {error && (
                <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isScanning}
                className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
              >
                {isScanning ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Scanning the Web...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    Start Deep Scan
                  </>
                )}
              </button>

              <p className="text-center text-xs text-slate-400">
                We prioritize your privacy. Your data is only used for the scan and never stored without consent.
              </p>
            </form>

            {/* Features List */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Globe, label: 'Social Discovery' },
                { icon: Lock, label: 'Breach Detection' },
                { icon: Fingerprint, label: 'Risk Scoring' },
                { icon: Eye, label: 'Tracker Analysis' }
              ].map((f, i) => (
                <div key={i} className="p-4 bg-white border border-slate-100 rounded-2xl flex items-center gap-3">
                  <f.icon className="w-5 h-5 text-indigo-500" />
                  <span className="text-sm font-medium text-slate-700">{f.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {isScanning ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-6 py-20"
                >
                  <div className="relative">
                    <div className="w-24 h-24 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin" />
                    <Shield className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 text-indigo-600" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold">Analyzing Online Presence</h3>
                    <p className="text-slate-500 max-w-sm mx-auto">
                      Our AI is currently scanning 500+ social networks, breach databases, and public records...
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, delay: i * 0.2 }}
                        className="w-2 h-2 bg-indigo-600 rounded-full"
                      />
                    ))}
                  </div>
                </motion.div>
              ) : report ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-8"
                >
                  {/* Risk Overview Card */}
                  <div className={cn("p-8 rounded-3xl border border-slate-200 shadow-sm", getRiskBg(report.riskLevel))}>
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                      <div className="w-48 h-48 shrink-0 relative">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={[
                                { value: report.riskScore },
                                { value: 100 - report.riskScore }
                              ]}
                              innerRadius={60}
                              outerRadius={80}
                              paddingAngle={5}
                              dataKey="value"
                              startAngle={90}
                              endAngle={450}
                            >
                              <Cell fill={report.riskLevel === 'High' ? '#ef4444' : report.riskLevel === 'Medium' ? '#f59e0b' : '#10b981'} />
                              <Cell fill="#e2e8f0" />
                            </Pie>
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                          <span className="text-3xl font-bold block">{report.riskScore}%</span>
                          <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Risk Score</span>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <h2 className="text-2xl font-bold">Privacy Risk: <span className={getRiskColor(report.riskLevel)}>{report.riskLevel}</span></h2>
                        </div>
                        <p className="text-slate-600 leading-relaxed">
                          {report.summary}
                        </p>
                        <div className="flex flex-wrap gap-3">
                          <div className="px-3 py-1 bg-white/50 rounded-full text-xs font-bold flex items-center gap-1.5">
                            <Globe className="w-3 h-3" /> {report.footprints.length} Profiles Found
                          </div>
                          <div className="px-3 py-1 bg-white/50 rounded-full text-xs font-bold flex items-center gap-1.5">
                            <AlertTriangle className="w-3 h-3" /> {report.breaches.length} Breaches Detected
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Tabs / Sections */}
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Footprints Section */}
                    <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold flex items-center gap-2">
                          <Globe className="w-5 h-5 text-indigo-600" />
                          Digital Presence
                        </h3>
                        <span className="text-xs font-bold text-slate-400">{report.footprints.length} results</span>
                      </div>
                      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                        {report.footprints.map((f, i) => (
                          <div key={i} className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between hover:bg-slate-100 transition-colors group">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-slate-100">
                                <Globe className="w-5 h-5 text-slate-400" />
                              </div>
                              <div>
                                <h4 className="text-sm font-bold">{f.platform}</h4>
                                <span className="text-[10px] uppercase font-bold text-slate-400">{f.category}</span>
                              </div>
                            </div>
                            <a href={f.url} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Breaches Section */}
                    <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5 text-red-500" />
                          Data Breaches
                        </h3>
                        <span className="text-xs font-bold text-slate-400">{report.breaches.length} detected</span>
                      </div>
                      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                        {report.breaches.length === 0 ? (
                          <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-2">
                            <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                            <p className="font-bold">No Breaches Found</p>
                            <p className="text-xs text-slate-400">Your data hasn't appeared in known leaks.</p>
                          </div>
                        ) : (
                          report.breaches.map((b, i) => (
                            <div key={i} className="p-4 border border-red-100 bg-red-50/30 rounded-2xl space-y-2">
                              <div className="flex justify-between items-start">
                                <h4 className="text-sm font-bold text-red-700">{b.name}</h4>
                                <span className="text-[10px] font-bold text-red-400">{b.date}</span>
                              </div>
                              <p className="text-xs text-slate-600 leading-relaxed">{b.description}</p>
                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {b.dataExposed.map((d, j) => (
                                  <span key={j} className="px-2 py-0.5 bg-red-100 text-red-600 text-[9px] font-bold rounded-full uppercase tracking-wider">
                                    {d}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Identity Theft Risk Prediction Section */}
                  <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Zap className="w-6 h-6 text-indigo-600" />
                        <h3 className="text-xl font-bold">AI Identity Theft Predictions</h3>
                      </div>
                      <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full">AI Pattern Detection</span>
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                      {report.identityTheftRisks.map((risk, i) => (
                        <div key={i} className="p-5 bg-slate-50 rounded-2xl border border-slate-100 space-y-3 relative overflow-hidden group">
                          <div className={cn(
                            "absolute top-0 left-0 w-1 h-full",
                            risk.probability === 'High' ? 'bg-red-500' : 
                            risk.probability === 'Medium' ? 'bg-amber-500' : 'bg-emerald-500'
                          )} />
                          <div className="flex items-center justify-between">
                            <h4 className="font-bold text-slate-900">{risk.riskType}</h4>
                            <span className={cn(
                              "text-[10px] font-bold px-2 py-0.5 rounded-full",
                              risk.probability === 'High' ? 'bg-red-100 text-red-600' : 
                              risk.probability === 'Medium' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                            )}>
                              {risk.probability} Prob.
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 leading-relaxed">{risk.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tracker Analysis Section */}
                  <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Activity className="w-6 h-6 text-indigo-600" />
                        <h3 className="text-xl font-bold">Advanced Tracking Exposure</h3>
                      </div>
                      <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full">Passive Analysis</span>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {report.trackingExposure.map((t, i) => (
                        <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                          <span className="text-[10px] uppercase font-bold text-slate-400">{t.trackerType}</span>
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold">{t.exposureLevel}</span>
                            <span className={cn(
                              "text-[10px] font-bold px-2 py-0.5 rounded-full",
                              t.exposureLevel === 'High' ? 'bg-red-100 text-red-600' : 
                              t.exposureLevel === 'Medium' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                            )}>
                              {t.exposureLevel} Exposure
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-500 leading-tight">{t.details}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recommendations Section */}
                  <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-6">
                    <div className="flex items-center gap-3">
                      <ShieldCheck className="w-6 h-6 text-indigo-400" />
                      <h3 className="text-xl font-bold">Privacy Recommendations</h3>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      {report.recommendations.map((rec, i) => (
                        <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                          <div className="w-6 h-6 shrink-0 bg-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center text-xs font-bold">
                            {i + 1}
                          </div>
                          <p className="text-sm text-slate-300 leading-relaxed">{rec}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Data Removal Guide */}
                  <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <History className="w-6 h-6 text-indigo-600" />
                        <h3 className="text-xl font-bold">Data Removal Resources</h3>
                      </div>
                      <button 
                        onClick={() => setShowRemovalGuide(!showRemovalGuide)}
                        className="text-sm font-bold text-indigo-600 hover:text-indigo-700"
                      >
                        {showRemovalGuide ? 'Hide' : 'View All'}
                      </button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      {removalResources.slice(0, showRemovalGuide ? undefined : 2).map((res, i) => (
                        <a 
                          key={i} 
                          href={res.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-4 border border-slate-100 rounded-2xl hover:border-indigo-200 hover:bg-indigo-50/30 transition-all group"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{res.name}</h4>
                            <ExternalLink className="w-4 h-4 text-slate-300 group-hover:text-indigo-400" />
                          </div>
                          <p className="text-xs text-slate-500">{res.desc}</p>
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center py-20 space-y-6">
                  <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center">
                    <Fingerprint className="w-10 h-10 text-indigo-600" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-slate-900">Ready to Scan</h3>
                    <p className="text-slate-500 max-w-sm mx-auto">
                      Enter your details on the left to start a comprehensive digital footprint analysis.
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-100">
                    <div className="text-center">
                      <span className="block text-2xl font-bold text-slate-900">500+</span>
                      <span className="text-[10px] uppercase font-bold text-slate-400">Sources</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-2xl font-bold text-slate-900">100%</span>
                      <span className="text-[10px] uppercase font-bold text-slate-400">Private</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-2xl font-bold text-slate-900">AI</span>
                      <span className="text-[10px] uppercase font-bold text-slate-400">Powered</span>
                    </div>
                  </div>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold">Footprint</span>
            </div>
            <p className="text-sm text-slate-500 max-w-xs">
              Empowering users to take control of their digital identity through advanced AI discovery and privacy analysis.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-sm">Product</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><a href="#" className="hover:text-indigo-600">Scan Features</a></li>
              <li><a href="#" className="hover:text-indigo-600">Privacy Score</a></li>
              <li><a href="#" className="hover:text-indigo-600">Data Removal</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-sm">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><a href="#" className="hover:text-indigo-600">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-indigo-600">Terms of Service</a></li>
              <li><a href="#" className="hover:text-indigo-600">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 pt-12 mt-12 border-t border-slate-100 text-center text-xs text-slate-400">
          © 2026 Footprint Privacy Solutions. All rights reserved.
        </div>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>
    </div>
  );
}
