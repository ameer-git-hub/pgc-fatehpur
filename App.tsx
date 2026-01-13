
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ChatInterface from './components/ChatInterface';
import AdmissionForm from './components/AdmissionForm';
import AdminDashboard from './components/AdminDashboard';
import { CONFIG } from './config';
import Logo from './components/Logo';
import { BookOpen, Award, Users, MapPin, CheckCircle2, ArrowRight, Lock, Map, ExternalLink, ShieldCheck, Microscope, Cpu, Laptop, BrainCircuit } from 'lucide-react';

const App: React.FC = () => {
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const handleAdminAccess = () => {
    const password = prompt("Enter Staff Password:");
    if (password === CONFIG.STAFF_PASSWORD) {
      setIsAdminOpen(true);
    } else if (password !== null) {
      alert("Incorrect password! Only PGC Fatehpur staff can access this section.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[700px] flex items-center overflow-hidden bg-[#800000]">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1600" 
              alt="Tech and Education" 
              className="w-full h-full object-cover opacity-20 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#800000] via-[#800000]/70 to-transparent"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full text-xs font-black tracking-widest uppercase mb-8 border border-white/20">
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.8)]"></span>
                Special Focus: ADP in Artificial Intelligence Now Open
              </div>
              <h1 className="text-6xl md:text-8xl font-black leading-none mb-8 tracking-tighter">
                Future is <span className="text-yellow-400">Intelligent</span>
              </h1>
              <p className="text-xl text-gray-200 mb-10 leading-relaxed font-medium">
                PGC {CONFIG.CAMPUS_NAME} is proud to introduce the Associate Degree in Artificial Intelligence. Secure your place in the most innovative field of the 21st century.
              </p>
              <div className="flex flex-wrap gap-6">
                <button 
                  onClick={() => document.getElementById('apply-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white text-[#800000] px-10 py-5 rounded-2xl font-black text-lg hover:bg-gray-100 transition-all flex items-center gap-3 group shadow-2xl shadow-black/20"
                >
                  Apply Now <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                </button>
                <div className="flex items-center gap-5 bg-black/30 backdrop-blur-xl px-8 py-5 rounded-2xl border border-white/10 shadow-2xl">
                   <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                      <BrainCircuit size={28} />
                   </div>
                  <div className="text-sm">
                    <p className="font-black text-lg leading-none">New Program</p>
                    <p className="text-[10px] text-gray-300 font-bold uppercase tracking-widest mt-1">ADP AI Enrollment Active</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Programs Grid Section */}
        <section className="py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-24">
              <h2 className="text-5xl font-black text-[#002E5D] mb-6 tracking-tight">Our Programs</h2>
              <div className="w-24 h-1.5 bg-[#E31E24] mx-auto rounded-full mb-8"></div>
              <p className="text-gray-500 max-w-2xl mx-auto font-medium text-lg leading-relaxed">Choose your path toward a successful career. Featuring our latest specialization in Artificial Intelligence.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
              {/* Flagship AI Card */}
              <div className="xl:col-span-2 group p-10 rounded-[2.5rem] border-2 border-indigo-100 bg-gradient-to-br from-indigo-50 to-white hover:shadow-[0_40px_80px_-20px_rgba(99,102,241,0.2)] hover:border-indigo-300 transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 -rotate-12 group-hover:scale-110 transition-transform">
                  <BrainCircuit size={140} />
                </div>
                <div className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                   <ShieldCheck size={12} /> Flagship Program
                </div>
                <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-8 bg-indigo-600 text-white shadow-xl shadow-indigo-200 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                  <BrainCircuit size={32} />
                </div>
                <h3 className="text-3xl font-black text-indigo-950 mb-2">ADAI</h3>
                <h4 className="text-sm font-bold text-indigo-400 mb-6 uppercase tracking-wider">Associate Degree in Artificial Intelligence</h4>
                <p className="text-indigo-900/70 leading-relaxed font-medium mb-8">Future-proof your career. Study Machine Learning, Neural Networks, Python, and Data Science in the most advanced tech lab in Fatehpur.</p>
                <div className="flex items-center gap-3 text-indigo-600 font-black text-sm uppercase tracking-widest">
                  Explore Future <ArrowRight size={18} />
                </div>
              </div>

              {/* Standard Cards */}
              {[
                { title: 'ADIT', name: 'Information Tech', icon: <Laptop />, desc: 'Modern software engineering and web development.', color: 'bg-orange-50 text-orange-600' },
                { title: 'ADS', name: 'Science', icon: <Microscope />, desc: 'Advanced studies in Science and Mathematics.', color: 'bg-green-50 text-green-600' },
                { title: 'ADC', name: 'Commerce', icon: <Users />, desc: 'Expertise in Finance, Accounts and Business.', color: 'bg-purple-50 text-purple-600' },
                { title: 'ADA', name: 'Arts', icon: <BookOpen />, desc: 'Diverse tracks in Social Sciences and Arts.', color: 'bg-blue-50 text-blue-600' },
              ].map((prog, i) => (
                <div key={i} className="group p-8 rounded-[2.5rem] border-2 border-transparent bg-gray-50 hover:bg-white hover:shadow-[0_20px_60px_-15px_rgba(128,0,0,0.1)] hover:border-[#800000]/10 transition-all duration-500">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${prog.color} group-hover:scale-110 transition-all duration-500 shadow-sm`}>
                    {prog.icon}
                  </div>
                  <h3 className="text-xl font-black text-[#002E5D] mb-1">{prog.title}</h3>
                  <h4 className="text-[10px] font-bold text-gray-400 mb-4 uppercase tracking-wider leading-tight">{prog.name}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed font-medium">{prog.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Admission Details & Form */}
        <section className="py-32 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-20">
              <div className="lg:w-1/3">
                <div className="sticky top-40 space-y-12">
                  <div>
                    <h2 className="text-4xl font-black text-[#002E5D] mb-12 tracking-tight leading-none">Admission Quick Info</h2>
                    <div className="space-y-8">
                      {[
                        'Eligibility: 45% minimum in Inter',
                        'New: Special AI Computing Lab',
                        'Duration: 2 Years (4 Semesters)',
                        `Intake: ${CONFIG.INTAKE_SEASON} ${CONFIG.INTAKE_YEAR}`,
                        'Recognition: HEC Degree of UCP'
                      ].map((info, i) => (
                        <div key={i} className="flex items-center gap-5 text-gray-700">
                          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                            <CheckCircle2 size={24} className="text-green-600" />
                          </div>
                          <span className="font-bold text-lg">{info}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-10 bg-[#800000] rounded-[2.5rem] text-white shadow-3xl shadow-red-900/30 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
                    <p className="text-sm opacity-80 mb-2 font-bold uppercase tracking-widest">Need immediate help?</p>
                    <h4 className="text-2xl font-black mb-6">Ask our AI!</h4>
                    <p className="text-sm text-red-200 font-medium leading-relaxed">Our AI assistant can help you understand the curriculum for our new Artificial Intelligence degree.</p>
                  </div>
                </div>
              </div>

              <div className="lg:w-2/3">
                <AdmissionForm />
              </div>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section className="py-32 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gray-900 rounded-[3rem] p-10 md:p-20 text-white flex flex-col lg:flex-row gap-16 relative">
               <div className="absolute top-0 right-0 p-20 opacity-10">
                  <MapPin size={300} />
               </div>
               <div className="lg:w-1/2 relative z-10">
                  <div className="inline-flex items-center gap-2 bg-red-600 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-8">
                    <Map size={16} /> Locate Us
                  </div>
                  <h2 className="text-5xl font-black mb-8 leading-tight tracking-tight">Visit the Campus in <span className="text-red-500">Fatehpur.</span></h2>
                  <p className="text-gray-400 text-lg font-medium leading-relaxed mb-12">Our state-of-the-art campus is located in the heart of Fatehpur city. Visit us today to experience the environment, meet the faculty, and secure your admission.</p>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-6 p-6 bg-white/5 rounded-3xl border border-white/10">
                      <div className="w-14 h-14 bg-red-500/20 rounded-2xl flex items-center justify-center text-red-500"><MapPin size={28} /></div>
                      <div>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Main Address</p>
                        <p className="text-xl font-bold">PGC Campus, Fatehpur, Layyah District</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 p-6 bg-white/5 rounded-3xl border border-white/10">
                      <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-500"><BookOpen size={28} /></div>
                      <div>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Office Hours</p>
                        <p className="text-xl font-bold">Mon - Sat: 08:30 AM - 04:00 PM</p>
                      </div>
                    </div>
                  </div>
               </div>
               <div className="lg:w-1/2 relative min-h-[400px]">
                  <div className="absolute inset-0 bg-gray-800 rounded-[2rem] overflow-hidden group shadow-2xl">
                    <img 
                      src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000" 
                      className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" 
                      alt="Map Visual" 
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-white/10 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/20 text-center max-w-[300px]">
                        <p className="text-xs font-black uppercase tracking-widest mb-4">Live Direction</p>
                        <p className="text-sm font-medium mb-8">Open PGC Fatehpur Campus in Google Maps for accurate navigation.</p>
                        <a 
                          href={`https://www.google.com/maps/search/Punjab+Group+of+Colleges+Fatehpur/@31.1762,71.2015,13z`} 
                          target="_blank" 
                          className="bg-white text-gray-900 px-8 py-4 rounded-2xl font-black flex items-center gap-3 justify-center hover:bg-gray-100 transition-all"
                        >
                          Open Maps <ExternalLink size={20} />
                        </a>
                      </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center pb-16 mb-16 border-b border-gray-100">
            <div className="flex items-center gap-12 mb-12 md:mb-0">
               <Logo size="lg" />
               <div className="border-l-2 border-gray-100 pl-12 hidden sm:block">
                  <p className="text-[#E31E24] font-black text-sm uppercase tracking-[0.3em] mb-1">{CONFIG.CAMPUS_NAME} Campus</p>
                  <p className="text-[#002E5D] font-bold text-xs uppercase tracking-wider">A Constituent College of University of Central Punjab</p>
               </div>
            </div>
            <div className="flex flex-col items-center md:items-end gap-6">
              <button 
                onClick={handleAdminAccess}
                className="flex items-center gap-3 text-gray-400 hover:text-[#800000] transition-all text-sm font-black uppercase tracking-widest bg-gray-50 px-8 py-4 rounded-2xl border-2 border-transparent hover:border-[#800000]/20"
              >
                <Lock size={16} /> Staff Dashboard
              </button>
              <p className="text-[10px] text-gray-300 font-black uppercase tracking-[0.2em]">Authorized Personnel Only</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            <p>&copy; {new Date().getFullYear()} Punjab Group of College, {CONFIG.CAMPUS_NAME} Campus. All rights reserved.</p>
            <div className="flex gap-12">
              <a href="#" className="hover:text-[#800000] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#800000] transition-colors">Admission Terms</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Admin Dashboard Modal */}
      {isAdminOpen && <AdminDashboard onClose={() => setIsAdminOpen(false)} />}

      {/* Floating Chat Interface */}
      <ChatInterface />
    </div>
  );
};

export default App;
