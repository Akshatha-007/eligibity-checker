import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  User, 
  Settings, 
  HelpCircle, 
  FileText, 
  Phone, 
  Search, 
  Bell, 
  Menu, 
  X, 
  Moon, 
  Sun, 
  Shield, 
  Scale, 
  Globe, 
  QrCode, 
  Mic, 
  Accessibility,
  MessageCircle,
  Eye,
  Activity,
  LogOut,
  ChevronRight,
  Plus,
  Lock,
  Scan,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { getSchemeRecommendations, chatWithAssistant } from './services/geminiService';
import { UserProfile, Scheme, Document } from './types';
import { MINISTRIES, ADS } from './constants';
import { cn } from './lib/utils';
import { QRCodeSVG } from 'qrcode.react';
import Markdown from 'react-markdown';

// --- Shared Components ---

const Button = ({ className, variant = 'primary', ...props }: any) => {
  const variants: any = {
    primary: "bg-gov-primary text-white hover:bg-blue-700 shadow-sm",
    secondary: "bg-gov-accent text-white hover:bg-amber-700 shadow-sm",
    outline: "border border-slate-300 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800",
    ghost: "hover:bg-slate-100 dark:hover:bg-zinc-800"
  };
  return (
    <button 
      className={cn("px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-tight transition-all active:scale-95 disabled:opacity-50", variants[variant], className)}
      {...props}
    />
  );
};

const Card = ({ className, children }: any) => (
  <div className={cn("bg-white dark:bg-zinc-900 rounded-xl border border-gov-border dark:border-zinc-800 shadow-sm overflow-hidden", className)}>
    {children}
  </div>
);

// --- Layout Component ---

const Layout = ({ children, darkMode, setDarkMode, accessibilityOptions, setAccessibilityOptions }: any) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isAccessMenuOpen, setIsAccessMenuOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: User, label: 'Profile', path: '/profile' },
    { icon: Scale, label: 'Schemes', path: '/schemes' },
    { icon: FileText, label: 'Documents', path: '/documents' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className={cn(
      "min-h-screen flex flex-col font-sans",
      darkMode && "dark",
      accessibilityOptions.dyslexiaFriendly && "dyslexia-friendly",
      accessibilityOptions.adhdMode && "adhd-mode",
      accessibilityOptions.highContrast && "high-contrast",
      accessibilityOptions.lowSaturation && "low-saturation",
      accessibilityOptions.invertColors && "invert-colors",
      accessibilityOptions.largerText && "larger-text",
      accessibilityOptions.smallerText && "smaller-text"
    )}>
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-white dark:bg-zinc-950 border-b border-gov-border dark:border-zinc-800 shadow-sm shrink-0">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setIsMenuOpen(true)} className="md:hidden p-2">
              <Menu className="w-6 h-6" />
            </button>
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gov-accent rounded flex items-center justify-center text-white font-bold text-[10px] text-center leading-none p-1">
                GA-RU-NDA
              </div>
              <div>
                <h1 className="font-display font-extrabold text-lg text-gov-deep leading-tight uppercase tracking-tight dark:text-blue-400">Yojana AI</h1>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Govt. of Karnataka • Digital India</p>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex flex-1 max-w-xl px-10">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search schemes by keyword or ministry..." 
                className="w-full bg-slate-100 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 rounded-lg py-2 px-10 text-sm focus:outline-none focus:ring-2 focus:ring-gov-primary transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
             <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/40 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-[10px] font-bold text-gov-primary uppercase tracking-tight">System Online</span>
            </div>
            <button 
              onClick={() => setIsAccessMenuOpen(true)}
              className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg"
            >
              <Accessibility className="w-5 h-5 text-zinc-500" />
            </button>
            <button 
              onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg relative"
            >
              <Bell className="w-5 h-5 text-zinc-500" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 border border-white dark:border-zinc-950 rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-white font-semibold text-xs border border-slate-200 cursor-pointer">
              KA
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Nav */}
        <aside className="hidden md:flex w-16 bg-white dark:bg-zinc-950 border-r border-gov-border dark:border-zinc-800 flex-col items-center py-6 gap-8 shrink-0">
          {menuItems.map(item => (
            <Link 
              key={item.path} 
              to={item.path} 
              title={item.label}
              className={cn(
                "p-2 rounded-lg transition-colors",
                location.pathname === item.path 
                  ? "text-gov-primary bg-blue-50 dark:bg-blue-900/20" 
                  : "text-slate-400 hover:text-gov-primary hover:bg-slate-50 dark:hover:bg-zinc-900"
              )}
            >
              <item.icon className="w-6 h-6" />
            </Link>
          ))}
          <button className="text-slate-400 p-2 mt-auto" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
          </button>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto">
          <main className="max-w-7xl mx-auto w-full px-4 py-8">
            {children}
          </main>
          
          {/* Footer Component inside scroll area */}
          <footer className="bg-slate-900 text-white px-6 py-12">
            {/* Same footer content as before but themed slate-900 */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gov-accent rounded flex items-center justify-center text-white font-bold text-xs">Y</div>
                  <h2 className="font-display font-extrabold text-lg uppercase tracking-tight">Yojana AI</h2>
                </div>
                <p className="text-xs text-slate-400 uppercase font-semibold leading-relaxed">
                  Your intelligent companion for exploring and applying to government schemes in Karnataka and India.
                </p>
                <div className="flex gap-4 opacity-50">
                  <Globe className="w-5 h-5" />
                  <Shield className="w-5 h-5" />
                  <Scale className="w-5 h-5" />
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Quick Links</h3>
                <ul className="space-y-2 text-xs font-semibold text-slate-300">
                  <li><Link to="/about" className="hover:text-white">About Us</Link></li>
                  <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
                  <li><Link to="/faq" className="hover:text-white">FAQs</Link></li>
                  <li><Link to="/terms" className="hover:text-white">Terms & Conditions</Link></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Useful Portals</h3>
                <ul className="space-y-2 text-xs font-semibold text-slate-300">
                  <li><a href="https://myscheme.gov.in" target="_blank" rel="noreferrer" className="hover:text-white">myScheme</a></li>
                  <li><a href="https://digilocker.gov.in" target="_blank" rel="noreferrer" className="hover:text-white">DigiLocker</a></li>
                  <li><a href="https://umang.gov.in" target="_blank" rel="noreferrer" className="hover:text-white">UMANG</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Get in Touch</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  4th Floor, NeGD, Electronics Niketan, 6 CGO Complex, New Delhi - 110003
                </p>
                <p className="text-xs font-bold text-gov-primary">support-myscheme@gov.in</p>
              </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 flex items-center justify-between text-[10px] opacity-60 uppercase font-bold tracking-widest">
              <span>© 2026 Yojana AI. v-3.1.8-Stable</span>
              <div className="flex items-center gap-4">
                <span>Powered by Digital India</span>
                <div className="flex gap-2">
                  <Globe className="w-3 h-3" />
                  <FileText className="w-3 h-3" />
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Notification Drawer */}
      <AnimatePresence>
        {isNotificationOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            className="fixed top-0 right-0 bottom-0 w-80 bg-white dark:bg-zinc-900 border-l border-zinc-200 dark:border-zinc-800 z-[60] shadow-2xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Notifications</h3>
              <button onClick={() => setIsNotificationOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg border border-zinc-100 dark:border-zinc-700">
                  <p className="text-sm font-medium">New Scheme Unlocked!</p>
                  <p className="text-xs text-zinc-500 mt-1">Based on your updated income profile, you are now eligible for PM-KISAN.</p>
                  <p className="text-[10px] text-zinc-400 mt-2">2 hours ago</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accessibility Menu */}
      <AnimatePresence>
        {isAccessMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed inset-0 bg-black/50 z-[70] flex items-center justify-center p-4"
            onClick={() => setIsAccessMenuOpen(false)}
          >
            <div 
              className="bg-white dark:bg-zinc-900 rounded-2xl w-full max-w-md p-6 space-y-4"
              onClick={e => e.stopPropagation()}
            >
              <h3 className="font-bold text-xl mb-4">Accessibility Options</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Dyslexia Friendly', key: 'dyslexiaFriendly' },
                  { label: 'ADHD Mode', key: 'adhdMode' },
                  { label: 'High Contrast', key: 'highContrast' },
                  { label: 'Low Saturation', key: 'lowSaturation' },
                  { label: 'Invert Colors', key: 'invertColors' },
                  { label: 'Larger Text', key: 'largerText' },
                  { label: 'Smaller Text', key: 'smallerText' },
                  { label: 'Hide Images', key: 'hideImages' },
                ].map(opt => (
                  <button
                    key={opt.key}
                    onClick={() => setAccessibilityOptions((prev: any) => ({ ...prev, [opt.key]: !prev[opt.key] }))}
                    className={cn(
                      "p-3 rounded-xl border text-sm font-medium transition-all text-left",
                      accessibilityOptions[opt.key] 
                        ? "bg-k-red text-white border-k-red" 
                        : "bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <Button onClick={() => setAccessibilityOptions({})} variant="outline" className="w-full">Reset All Settings</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Page Components ---

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  return (
    <div className="space-y-8">
      {/* Top Banner Stats */}
      <section className="bg-white dark:bg-zinc-900 rounded-xl p-4 border border-gov-border dark:border-zinc-800 flex flex-wrap gap-8 justify-around items-center shadow-sm">
        <div className="text-center group cursor-pointer">
          <p className="text-[9px] uppercase font-bold text-slate-500 tracking-widest mb-1 group-hover:text-gov-primary transition-colors">C&AG of India</p>
          <p className="text-xl font-display font-black text-gov-deep dark:text-blue-400">2 SCHEMES</p>
        </div>
        <div className="w-px h-8 bg-gov-border dark:bg-zinc-800 hidden md:block" />
        <div className="text-center group cursor-pointer">
          <p className="text-[9px] uppercase font-bold text-slate-500 tracking-widest mb-1 group-hover:text-gov-primary transition-colors">Ministry of Agriculture</p>
          <p className="text-xl font-display font-black text-gov-deep dark:text-blue-400">43 SCHEMES</p>
        </div>
        <div className="w-px h-8 bg-gov-border dark:bg-zinc-800 hidden md:block" />
        <div className="text-center group cursor-pointer">
          <p className="text-[9px] uppercase font-bold text-slate-500 tracking-widest mb-1 group-hover:text-gov-primary transition-colors">Ministry of Ayush</p>
          <p className="text-xl font-display font-black text-gov-deep dark:text-blue-400">10 SCHEMES</p>
        </div>
        <div className="w-px h-8 bg-gov-border dark:bg-zinc-800 hidden md:block" />
        <div className="text-center group cursor-pointer">
          <p className="text-[9px] uppercase font-bold text-slate-500 tracking-widest mb-1 group-hover:text-gov-primary transition-colors">Digital India Corportions</p>
          <p className="text-xl font-display font-black text-gov-deep dark:text-blue-400">3.1.8 V</p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Banner */}
        <section className="lg:col-span-2 relative h-[300px] rounded-2xl overflow-hidden shadow-md">
          <img 
            src={ADS[0].image} 
            className="absolute inset-0 w-full h-full object-cover"
            alt="Feature"
            referrerPolicy='no-referrer'
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gov-deep/90 to-blue-900/40 flex items-center p-8">
            <div className="max-w-md space-y-3 text-white">
              <span className="bg-orange-500 text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-tighter">Active Priority</span>
              <h2 className="text-3xl font-display font-black leading-tight uppercase tracking-tighter">PM-YASHASVI Scholarship</h2>
              <p className="text-blue-100 text-xs opacity-90 leading-relaxed">For OBC, EBC, and DNT students studying in Top Class Schools. Last date for application: 31st Oct 2026.</p>
              <div className="flex gap-2 pt-1">
                <Button className="bg-white text-gov-deep hover:bg-blue-50 px-6 py-2">Apply Now</Button>
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 px-6 py-2">Criteria</Button>
              </div>
            </div>
          </div>
        </section>

        {/* AI Recommendations Highlight */}
        <Card className="p-5 flex flex-col justify-between border-l-4 border-l-gov-primary">
          <div>
            <div className="flex justify-between items-start">
              <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">AI Matching</h3>
              <div className="w-8 h-8 bg-blue-50 dark:bg-blue-900/20 rounded flex items-center justify-center">
                <Accessibility className="w-5 h-5 text-gov-primary" />
              </div>
            </div>
            <p className="text-base font-black text-gov-deep dark:text-blue-400 mt-4 uppercase tracking-tight">3 NEW MATCHES FOUND</p>
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Based on your updated Income Certificate (RD123) and OBC category status.</p>
          </div>
          <Button className="w-full mt-4">Explore Best Matches</Button>
        </Card>
      </div>

      {/* Directory Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest flex items-center gap-2">
            <Menu className="w-4 h-4 text-gov-primary" />
            Ministry Scheme Directory
          </h2>
          <Link to="/ministries" className="text-gov-primary text-[10px] font-black uppercase tracking-tighter hover:underline">
            View All Industries →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {MINISTRIES.slice(0, 9).map((m: any, idx: number) => (
            <Card key={m.name} className="p-4 hover:border-gov-primary transition-all group flex flex-col justify-between h-32">
              <div>
                <div className="flex justify-between items-start">
                  <span className="text-lg opacity-80 group-hover:opacity-100 transition-opacity">
                    {idx % 3 === 0 ? '🚜' : idx % 3 === 1 ? '🎓' : '🏥'}
                  </span>
                  <span className="text-[10px] font-black text-gov-primary">{m.schemes} SCHEMES</span>
                </div>
                <h4 className="text-[10px] font-bold mt-2 leading-tight uppercase tracking-tight line-clamp-2 text-slate-700 dark:text-slate-300">{m.name}</h4>
              </div>
              <p className="text-[9px] text-slate-400 font-medium truncate uppercase">PM-KISAN, NFSM...</p>
            </Card>
          ))}
          <Card className="p-4 bg-slate-50 dark:bg-zinc-900/50 flex flex-col items-center justify-center gap-1 border-dashed group cursor-pointer hover:bg-gov-primary/5">
             <Plus className="w-6 h-6 text-slate-300 group-hover:text-gov-primary" />
             <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">View 40+ More</span>
          </Card>
        </div>
      </section>
    </div>
  );
};

const SchemeCheckerPage = () => {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    age: 0,
    gender: 'Male',
    income: 0,
    occupation: 'Student',
    state: 'Karnataka',
    district: '',
    category: 'General',
    specialConditions: []
  });
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const steps = [
    { label: 'Basic Info', fields: ['name', 'age', 'gender'] },
    { label: 'Location', fields: ['state', 'district'] },
    { label: 'Economic Status', fields: ['income', 'occupation', 'category'] },
    { label: 'Special Status', fields: ['specialConditions'] }
  ];

  const handleNext = async () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      setLoading(true);
      try {
        const res = await getSchemeRecommendations(profile);
        setResults(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  };

  const toggleCondition = (cond: string) => {
    setProfile(p => ({
      ...p,
      specialConditions: p.specialConditions.includes(cond)
        ? p.specialConditions.filter(c => c !== cond)
        : [...p.specialConditions, cond]
    }));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-display font-bold">Scheme Eligibility Checker</h2>
        <p className="text-zinc-500">Answer a few questions to find the best schemes for you.</p>
      </div>

      {!results ? (
        <Card className="p-8">
          <div className="flex justify-between mb-12">
            {steps.map((s, i) => (
              <div key={s.label} className="flex flex-col items-center gap-2 relative">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all",
                  step >= i ? "bg-k-red text-white" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-400"
                )}>
                  {step > i ? <CheckCircle2 className="w-6 h-6" /> : i + 1}
                </div>
                <span className="text-[10px] uppercase font-bold tracking-tight opacity-60 absolute -bottom-6 whitespace-nowrap">{s.label}</span>
                {i < steps.length - 1 && (
                  <div className={cn(
                    "absolute left-10 top-5 w-full h-[2px] -z-10",
                    step > i ? "bg-k-red" : "bg-zinc-100 dark:bg-zinc-800"
                  )} />
                )}
              </div>
            ))}
          </div>

          <div className="py-8 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div 
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                {step === 0 && (
                  <>
                    <div className="space-y-2">
                      <label className="text-sm font-bold">Full Name</label>
                      <input 
                        type="text" 
                        value={profile.name}
                        onChange={e => setProfile({...profile, name: e.target.value})}
                        className="w-full bg-zinc-50 dark:bg-zinc-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-gov-primary"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-bold">Age</label>
                        <input 
                          type="number" 
                          value={profile.age || ''}
                          onChange={e => setProfile({...profile, age: Number(e.target.value)})}
                          className="w-full bg-zinc-50 dark:bg-zinc-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-gov-primary"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold">Gender</label>
                        <select 
                          value={profile.gender}
                          onChange={e => setProfile({...profile, gender: e.target.value})}
                          className="w-full bg-zinc-50 dark:bg-zinc-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-gov-primary"
                        >
                          <option>Male</option>
                          <option>Female</option>
                          <option>Transgender</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}
                {step === 1 && (
                  <>
                    <div className="space-y-2">
                      <label className="text-sm font-bold">State</label>
                      <input 
                        type="text" 
                        value={profile.state}
                        readOnly
                        className="w-full bg-zinc-100 dark:bg-zinc-800 p-4 rounded-xl outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold">District (Karnataka)</label>
                      <select 
                        value={profile.district}
                        onChange={e => setProfile({...profile, district: e.target.value})}
                        className="w-full bg-zinc-50 dark:bg-zinc-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-gov-primary"
                      >
                        <option value="">Select District</option>
                        <option>Bagalkot</option>
                        <option>Ballari</option>
                        <option>Belagavi</option>
                        <option>Bengaluru Urban</option>
                        <option>Bengaluru Rural</option>
                        <option>Bidar</option>
                        <option>Chamarajanagar</option>
                        <option>Chikballapur</option>
                        <option>Chikkamagaluru</option>
                        <option>Chitradurga</option>
                        <option>Dakshina Kannada</option>
                        <option>Davanagere</option>
                        <option>Dharwad</option>
                        <option>Gadag</option>
                        <option>Hassan</option>
                        <option>Haveri</option>
                        <option>Kalaburagi</option>
                        <option>Kodagu</option>
                        <option>Kolar</option>
                        <option>Koppal</option>
                        <option>Mandya</option>
                        <option>Mysuru</option>
                        <option>Raichur</option>
                        <option>Ramanagara</option>
                        <option>Shivamogga</option>
                        <option>Tumakuru</option>
                        <option>Udupi</option>
                        <option>Uttara Kannada</option>
                        <option>Vijayanagara</option>
                        <option>Vijayapura</option>
                        <option>Yadgir</option>
                      </select>
                    </div>
                  </>
                )}
                {step === 2 && (
                  <>
                    <div className="space-y-2">
                      <label className="text-sm font-bold">Annual Family Income (₹)</label>
                      <input 
                        type="number" 
                        value={profile.income || ''}
                        onChange={e => setProfile({...profile, income: Number(e.target.value)})}
                        className="w-full bg-zinc-50 dark:bg-zinc-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-k-red"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-bold">Occupation</label>
                        <select 
                          value={profile.occupation}
                          onChange={e => setProfile({...profile, occupation: e.target.value})}
                          className="w-full bg-zinc-50 dark:bg-zinc-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-k-red"
                        >
                          <option>Student</option>
                          <option>Farmer</option>
                          <option>Unemployed</option>
                          <option>Self-Employed</option>
                          <option>Government Employee</option>
                          <option>Private Employee</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold">Caste Category</label>
                        <select 
                          value={profile.category}
                          onChange={e => setProfile({...profile, category: e.target.value})}
                          className="w-full bg-zinc-50 dark:bg-zinc-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-k-red"
                        >
                          <option>General</option>
                          <option>OBC</option>
                          <option>SC</option>
                          <option>ST</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}
                {step === 3 && (
                  <div className="grid grid-cols-2 gap-3">
                    {['Farmer', 'Student', 'Differently Abled', 'Minority', 'Ex-Serviceman', 'BPL Card Holder'].map(cond => (
                      <button
                        key={cond}
                        onClick={() => toggleCondition(cond)}
                        className={cn(
                          "p-4 rounded-xl border text-sm font-bold transition-all text-left flex items-center justify-between",
                          profile.specialConditions.includes(cond)
                            ? "bg-k-red/10 border-k-red text-k-red"
                            : "bg-zinc-50 dark:bg-zinc-800 border-zinc-100 dark:border-zinc-700"
                        )}
                      >
                        {cond}
                        {profile.specialConditions.includes(cond) && <CheckCircle2 className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex gap-4 pt-8">
            {step > 0 && <Button variant="outline" className="flex-1" onClick={() => setStep(step - 1)}>Back</Button>}
            <Button className="flex-1" onClick={handleNext} disabled={loading}>
              {loading ? "Analyzing Profile..." : step === steps.length - 1 ? "Check Eligibility" : "Next Step"}
            </Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-8 pb-20">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold">Results Found</h3>
            <Button variant="outline" onClick={() => setResults(null)}>Reset Search</Button>
          </div>
          
          <div className="space-y-6">
            <h4 className="font-bold text-lg flex items-center gap-2">
              <CheckCircle2 className="text-green-500 w-5 h-5" />
              Eligible Schemes ({results.eligibleSchemes?.length || 0})
            </h4>
            <div className="grid grid-cols-1 gap-4">
              {results.eligibleSchemes?.map((s: any) => (
                <Card key={s.name} className="p-6 space-y-4 border-l-4 border-l-green-500">
                  <div className="flex justify-between items-start">
                    <div>
                      <h5 className="text-xl font-bold">{s.name}</h5>
                      <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{s.category}</span>
                    </div>
                    <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold uppercase">
                      {s.probability} Probability
                    </div>
                  </div>
                  <div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-xl">
                    <p className="text-sm font-bold text-zinc-500 mb-1">Why you are eligible:</p>
                    <p className="text-sm italic">{s.reason}</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <p className="text-sm font-bold">Benefits:</p>
                      <ul className="text-sm space-y-1 text-zinc-500">
                        {s.benefits.map((b: string) => <li key={b} className="flex gap-2"><div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 shrink-0" /> {b}</li>)}
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-bold">Documents Required:</p>
                      <ul className="text-sm space-y-1 text-zinc-500">
                        {s.documents.map((d: string) => <li key={d} className="flex gap-2"><div className="w-1.5 h-1.5 bg-k-gold rounded-full mt-1.5 shrink-0" /> {d}</li>)}
                      </ul>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex gap-4">
                    <Button className="flex-1">Apply Now</Button>
                    <Button variant="outline" className="flex-1">View Guide</Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold text-lg flex items-center gap-2">
              <AlertCircle className="text-zinc-400 w-5 h-5" />
              Not Eligible ({results.notEligibleSchemes?.length || 0})
            </h4>
            <div className="grid grid-cols-1 gap-4">
              {results.notEligibleSchemes?.map((s: any) => (
                <Card key={s.name} className="p-4 bg-zinc-50 dark:bg-zinc-800/20 border-zinc-100 dark:border-zinc-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="font-bold opacity-60">{s.name}</h5>
                      <p className="text-xs text-zinc-400 mt-1">{s.reason}</p>
                    </div>
                    {s.fix && (
                      <div className="text-[10px] bg-k-gold/10 text-k-gold border border-k-gold/20 px-2 py-1 rounded">
                        Action: {s.fix}
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ProfilePage = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const documents: Document[] = [
    { id: '1', name: 'Aadhar Card', type: 'Identity', url: '#', locked: true },
    { id: '2', name: 'PAN Card', type: 'Identity', url: '#', locked: true },
    { id: '3', name: 'SSLC Marks Card', type: 'Education', url: '#', locked: true },
    { id: '4', name: 'Caste Certificate', type: 'Legal', url: '#', locked: true },
    { id: '5', name: 'Income Certificate', type: 'Financial', url: '#', locked: true },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-1 space-y-6">
        <Card className="p-8 text-center space-y-4">
          <div className="relative inline-block">
            <div className="w-32 h-32 rounded-full border-4 border-k-gold mx-auto overflow-hidden bg-zinc-100 flex items-center justify-center">
              <User className="w-16 h-16 text-zinc-300" />
            </div>
            <div className="absolute bottom-1 right-1 bg-green-500 w-6 h-6 rounded-full border-4 border-white dark:border-zinc-900" title="Verified Account" />
          </div>
          <div>
            <h3 className="text-xl font-display font-bold">Sahana Shetty</h3>
            <p className="text-zinc-500 text-sm">Verified Citizen | Karnataka</p>
            <p className="text-zinc-400 text-xs mt-1">+91 98765 43210</p>
          </div>
          <div className="flex items-center justify-center gap-4 py-2">
            <div className="text-center">
              <div className="text-lg font-bold">12</div>
              <div className="text-[10px] uppercase font-bold opacity-50">Applied</div>
            </div>
            <div className="w-px h-8 bg-zinc-200 dark:bg-zinc-800" />
            <div className="text-center">
              <div className="text-lg font-bold">4</div>
              <div className="text-[10px] uppercase font-bold opacity-50">Active</div>
            </div>
          </div>
          <div className="space-y-2 pt-2">
            <div className="text-left bg-zinc-50 dark:bg-zinc-800/50 p-3 rounded-lg border border-zinc-100 dark:border-zinc-700">
              <p className="text-[10px] font-bold text-zinc-400 uppercase">Face Bio-Identity</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <p className="text-xs font-bold">FaceID (Registered)</p>
              </div>
            </div>
          </div>
          <Button variant="outline" className="w-full">Edit Profile</Button>
        </Card>

        <Card className="p-6">
          <h4 className="font-bold mb-4 flex items-center gap-2">
            <QrCode className="w-4 h-4 text-k-red" />
            Your QR Identity
          </h4>
          <div className="bg-zinc-50 dark:bg-zinc-800 p-4 rounded-xl flex items-center justify-center mb-4">
            <QRCodeSVG value="Citizen-Sahana-Shetty-ID-9922x" size={150} />
          </div>
          <p className="text-[10px] text-center text-zinc-400 uppercase tracking-widest font-bold">Scan at any CSC center</p>
        </Card>
      </div>

      <div className="md:col-span-2 space-y-8">
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-display font-bold">Document Vault</h3>
            <button 
              onClick={() => setIsUnlocked(!isUnlocked)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all",
                isUnlocked ? "bg-green-100 text-green-700" : "bg-k-red/10 text-k-red"
              )}
            >
              {isUnlocked ? <><Lock className="w-3 h-3" /> Lock Vault</> : <><Scan className="w-3 h-3" /> Biometric Unlock</>}
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {documents.map(doc => (
              <Card key={doc.id} className="p-4 hover:border-k-gold transition-all cursor-pointer group">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-400 group-hover:bg-k-gold/10 group-hover:text-k-gold transition-colors">
                    {doc.locked && !isUnlocked ? <Lock className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm truncate">{doc.name}</h4>
                    <p className="text-[10px] text-zinc-400 uppercase font-bold">{doc.type}</p>
                    <div className="mt-2 flex gap-2">
                      <button className="text-[10px] font-bold text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 uppercase">View</button>
                      <button className="text-[10px] font-bold text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 uppercase">Verify</button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
            <button className="border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-k-red hover:bg-k-red/5 transition-all text-zinc-400 hover:text-k-red group">
              <Plus className="w-8 h-8 opacity-40 group-hover:opacity-100" />
              <span className="text-xs font-bold uppercase tracking-widest">Add Document</span>
            </button>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-2xl font-display font-bold">Application Status</h3>
          <Card className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {[
              { name: 'Gruha Lakshmi Scheme', status: 'Approved', color: 'text-green-500' },
              { name: 'Karnataka Skill Policy', status: 'In Review', color: 'text-k-gold' },
              { name: 'PM-KISAN Kist 14', status: 'Payment Released', color: 'text-blue-500' },
            ].map((app, i) => (
              <div key={i} className="p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm">{app.name}</h4>
                  <p className="text-[10px] text-zinc-400 uppercase font-bold">Applied on 20/04/2026</p>
                </div>
                <div className={cn("text-xs font-bold", app.color)}>{app.status}</div>
              </div>
            ))}
          </Card>
        </section>
      </div>
    </div>
  );
};

const SettingsPage = ({ darkMode, setDarkMode, accessibilityOptions, setAccessibilityOptions }: any) => {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <h2 className="text-3xl font-display font-bold">Settings</h2>
      
      <section className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-widest opacity-60">General</h3>
        <Card className="divide-y divide-zinc-100 dark:divide-zinc-800">
          <div className="p-4 flex items-center justify-between">
            <div className="flex gap-3 items-center">
              <Globe className="w-5 h-5 text-zinc-400" />
              <div>
                <p className="font-bold text-sm">Language</p>
                <p className="text-xs text-zinc-500">Choose your preferred language</p>
              </div>
            </div>
            <select className="bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 rounded-lg text-sm border-none outline-none">
              <option>English</option>
              <option>ಕನ್ನಡ (Kannada)</option>
              <option>हिन्दी (Hindi)</option>
            </select>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex gap-3 items-center">
              {darkMode ? <Sun className="w-5 h-5 text-zinc-400" /> : <Moon className="w-5 h-5 text-zinc-400" />}
              <div>
                <p className="font-bold text-sm">Appearance</p>
                <p className="text-xs text-zinc-500">Toggle between dark and light mode</p>
              </div>
            </div>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={cn(
                "w-12 h-6 rounded-full relative transition-colors",
                darkMode ? "bg-k-red" : "bg-zinc-300"
              )}
            >
              <div className={cn(
                "absolute top-1 w-4 h-4 rounded-full bg-white transition-all shadow-sm",
                darkMode ? "left-7" : "left-1"
              )} />
            </button>
          </div>
        </Card>
      </section>

      <section className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-widest opacity-60">Security</h3>
        <Card className="divide-y divide-zinc-100 dark:divide-zinc-800">
          <div className="p-4 flex items-center justify-between">
            <div className="flex gap-3 items-center">
              <Lock className="w-5 h-5 text-zinc-400" />
              <div>
                <p className="font-bold text-sm">Biometric Lock</p>
                <p className="text-xs text-zinc-500">Require fingerprint/face ID for vault</p>
              </div>
            </div>
            <button className="w-12 h-6 rounded-full bg-k-red relative"><div className="absolute top-1 left-7 w-4 h-4 rounded-full bg-white" /></button>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex gap-3 items-center">
              <MessageCircle className="w-5 h-5 text-zinc-400" />
              <div>
                <p className="font-bold text-sm">ISL Assistant</p>
                <p className="text-xs text-zinc-500">Sign language support for accessibility</p>
              </div>
            </div>
            <button className="text-xs font-bold text-k-red uppercase">Enable</button>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex gap-3 items-center">
              <Activity className="w-5 h-5 text-zinc-400" />
              <div>
                <p className="font-bold text-sm">Mobile Signal Check</p>
                <p className="text-xs text-zinc-500">Verify connectivity for offline mode</p>
              </div>
            </div>
            <button className="text-xs font-bold text-green-500 uppercase">Strong</button>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex gap-3 items-center">
              <Activity className="w-5 h-5 text-zinc-400" />
              <div>
                <p className="font-bold text-sm">Login Activity</p>
                <p className="text-xs text-zinc-500">Manage your active sessions</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 opacity-30" />
          </div>
        </Card>
      </section>

      <section className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-widest opacity-60">Legal</h3>
        <div className="grid grid-cols-2 gap-4">
          <button className="p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-left hover:border-k-red transition-all">
            <p className="font-bold text-sm">Terms of Service</p>
            <p className="text-[10px] text-zinc-400 uppercase font-bold mt-1">Read more</p>
          </button>
          <button className="p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-left hover:border-k-red transition-all">
            <p className="font-bold text-sm">Privacy Policy</p>
            <p className="text-[10px] text-zinc-400 uppercase font-bold mt-1">Read more</p>
          </button>
        </div>
      </section>

      <Button variant="outline" className="w-full text-k-red hover:bg-red-50 dark:hover:bg-red-950/20 flex items-center justify-center gap-2">
        <LogOut className="w-4 h-4" />
        Log Out of Yojana AI
      </Button>
    </div>
  );
};

// --- Main App Component ---

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model', content: string }[]>([
    { role: 'model', content: "Hello! I am Yojana Assistant. How can I help you today? I can speak English, Kannada, and Hindi." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const history = messages.map(m => ({ 
        role: m.role, 
        parts: [{ text: m.content }] 
      }));
      const aiResponse = await chatWithAssistant(history, userMsg);
      setMessages(prev => [...prev, { role: 'model', content: aiResponse }]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-k-red text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-[80]"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-[400px] max-w-[90vw] h-[600px] max-h-[80vh] bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl border border-zinc-200 dark:border-zinc-800 z-[80] flex flex-col overflow-hidden"
          >
            <div className="bg-k-red p-4 text-white flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold">YI</div>
              <div>
                <p className="font-bold leading-none">Scheme Chatbot</p>
                <p className="text-[10px] uppercase font-bold opacity-60 tracking-widest mt-1">AI Assistant • Online</p>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((m, i) => (
                <div key={i} className={cn("flex", m.role === 'user' ? "justify-end" : "justify-start")}>
                  <div className={cn(
                    "max-w-[85%] p-3 rounded-2xl text-sm",
                    m.role === 'user' 
                      ? "bg-k-red text-white rounded-tr-none" 
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-tl-none prose dark:prose-invert"
                  )}>
                    <Markdown>{m.content}</Markdown>
                  </div>
                </div>
              ))}
              {loading && <div className="flex justify-start"><div className="bg-zinc-100 rounded-2xl p-3 animate-pulse">Assistant is typing...</div></div>}
            </div>
            <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 flex gap-2">
              <button className="p-2 text-zinc-400 hover:text-k-red transition-colors"><Mic className="w-5 h-5" /></button>
              <input 
                type="text" 
                placeholder="Ask me about scholarships, grants..." 
                className="flex-1 bg-zinc-50 dark:bg-zinc-800 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-k-red"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && handleSend()}
              />
              <button 
                onClick={handleSend}
                className="p-2 bg-k-red text-white rounded-xl active:scale-95 transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [showNotificationPrompt, setShowNotificationPrompt] = useState(true);
  const [accessibilityOptions, setAccessibilityOptions] = useState<any>({
    dyslexiaFriendly: false,
    adhdMode: false,
    highContrast: false,
    lowSaturation: false,
    invertColors: false,
    largerText: false,
    smallerText: false,
    hideImages: false
  });

  return (
    <Router>
      <Layout 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        accessibilityOptions={accessibilityOptions}
        setAccessibilityOptions={setAccessibilityOptions}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/schemes" element={<SchemeCheckerPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/documents" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage darkMode={darkMode} setDarkMode={setDarkMode} accessibilityOptions={accessibilityOptions} setAccessibilityOptions={setAccessibilityOptions} />} />
        </Routes>
      </Layout>

      <ChatBot />

      {/* Hero Notification Prompt */}
      <AnimatePresence>
        {showNotificationPrompt && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          >
            <Card className="max-w-sm p-8 text-center space-y-6">
              <div className="w-16 h-16 bg-k-red/10 text-k-red rounded-full flex items-center justify-center mx-auto">
                <Bell className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h2 className="text-xl font-bold">Stay Updated!</h2>
                <p className="text-sm text-zinc-500">Allow notifications to get alerts about new government schemes and application updates.</p>
              </div>
              <div className="flex gap-4">
                <Button variant="outline" className="flex-1" onClick={() => setShowNotificationPrompt(false)}>Don't Allow</Button>
                <Button className="flex-1" onClick={() => setShowNotificationPrompt(false)}>Allow</Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-k-red via-k-gold to-green-600 z-[110]" title="Karnataka Pride" />
    </Router>
  );
}
