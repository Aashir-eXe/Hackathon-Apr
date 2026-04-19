import React, { useState, useEffect } from 'react';

// Reusable Card for Community Requests
const RequestCard = ({ category, urgency, status, title, desc, tags, user, location, helpers }) => (
  <div className="bg-white p-6 lg:p-8 rounded-[32px] shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow">
    <div className="flex gap-2 mb-4">
      <span className="bg-[#E0F2F1] text-[#00796B] px-3 py-1 rounded-full text-[10px] font-bold uppercase">{category}</span>
      <span className={`${urgency === 'High' ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-500'} px-3 py-1 rounded-full text-[10px] font-bold uppercase`}>
        {urgency}
      </span>
      <span className="border border-gray-200 px-3 py-1 rounded-full text-[10px] font-semibold text-gray-400">{status}</span>
    </div>
    
    <h4 className="text-xl font-bold text-slate-900 mb-3 leading-tight">{title}</h4>
    <p className="text-gray-500 text-sm mb-6 flex-grow leading-relaxed">{desc}</p>
    
    <div className="flex gap-2 mb-6 flex-wrap">
      {tags.map(tag => (
        <span key={tag} className="bg-slate-50 text-slate-500 px-3 py-1 rounded-full text-[11px] font-medium border border-slate-100">
          {tag}
        </span>
      ))}
    </div>

    <div className="flex items-center justify-between pt-6 border-t border-gray-100 mt-auto">
      <div className="text-[11px] text-gray-400">
        <span className="font-bold text-slate-700">{user}</span> • {location} • {helpers}
      </div>
      <button className="border border-gray-200 px-4 py-2 rounded-full text-xs font-bold text-slate-700 hover:bg-slate-50 transition">
        Open details
      </button>
    </div>
  </div>
);

export default function App() {
  // --- LocalStorage Logic ---
  const [requests, setRequests] = useState(() => {
    const saved = localStorage.getItem('helphub_data');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        category: "Web Development", urgency: "High", status: "Open",
        title: "Need help making my portfolio responsive",
        desc: "My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.",
        tags: ['HTML/CSS', 'Responsive', 'Portfolio'],
        user: "Sara Noor", location: "Karachi", helpers: "1 helper interested"
      },
      {
        id: 2,
        category: "Design", urgency: "Medium", status: "Open",
        title: "Looking for Figma feedback on a poster",
        desc: "I have a draft poster for a campus community event and want sharper hierarchy and spacing.",
        tags: ['Figma', 'Poster', 'Design Review'],
        user: "Ayesha Khan", location: "Lahore", helpers: "1 helper interested"
      },
      {
        id: 3,
        category: "Career", urgency: "Low", status: "Solved",
        title: "Mock interview support for internships",
        desc: "Applying to frontend internships and need technical interview practice sessions.",
        tags: ['Interview Prep', 'Career', 'Frontend'],
        user: "Sara Noor", location: "Remote", helpers: "2 helpers interested"
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('helphub_data', JSON.stringify(requests));
  }, [requests]);

  const addNewRequest = () => {
    const newReq = {
      id: Date.now(),
      category: "New Task",
      urgency: "Medium",
      status: "Open",
      title: "Help needed with React LocalStorage " + (requests.length + 1),
      desc: "This is a new request added to test the local storage persistence logic.",
      tags: ['React', 'Logic', 'State'],
      user: "Guest User",
      location: "Online",
      helpers: "0 helpers"
    };
    setRequests([newReq, ...requests]);
  };

  return (
    <div className="min-h-screen bg-[#F8F5F1] font-sans selection:bg-teal-100">
      {/* --- Navbar --- */}
      <nav className="flex justify-between items-center px-6 lg:px-12 py-6 sticky top-0 bg-[#F8F5F1]/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#00897B] rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-teal-900/20">H</div>
            <span className="font-bold text-xl text-slate-800 tracking-tight">HelpHub AI</span>
          </div>
          <div className="hidden md:flex gap-8 text-gray-500 font-semibold text-[13px]">
            <a href="#" className="text-slate-900 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-0.5 after:bg-teal-600">Home</a>
            <a href="#" className="hover:text-slate-900 transition">Explore</a>
            <a href="#" className="hover:text-slate-900 transition">Leaderboard</a>
            <a href="#" className="hover:text-slate-900 transition">AI Center</a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-gray-500 font-bold text-xs bg-white/50 px-4 py-2 rounded-full border border-gray-200">
            Live community signals
          </button>
          <button className="bg-[#00796B] text-white px-6 py-2.5 rounded-full text-xs font-bold shadow-lg shadow-teal-800/20 hover:bg-[#00695C] transition">
            Join the platform
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* --- Hero Section --- */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8 pb-16">
          <div className="lg:col-span-2 bg-white rounded-[40px] p-8 lg:p-16 shadow-sm border border-gray-100 relative overflow-hidden">
            <span className="text-teal-600 font-bold tracking-[0.2em] text-[10px] mb-6 block uppercase text-teal-600">
              SMIT GRAND CODING NIGHT 2026
            </span>
            <h1 className="text-5xl lg:text-[80px] font-extrabold text-slate-900 leading-[1.05] mb-10 tracking-tight">
              Find help faster.<br />Become help that<br />matters.
            </h1>
            <p className="text-gray-500 text-lg max-w-lg mb-12 leading-relaxed font-medium">
              HelpHub AI is a community-powered support network for students, mentors, creators, and builders.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-[#00897B] text-white px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform shadow-xl shadow-teal-900/10">
                Open product demo
              </button>
              <button 
                onClick={addNewRequest}
                className="bg-white text-slate-800 border border-gray-200 px-10 py-4 rounded-full font-bold hover:bg-gray-50 transition"
              >
                Post a request
              </button>
            </div>
          </div>

          <div className="bg-[#0A2624] rounded-[40px] p-10 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-[#FFC107] rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <div className="absolute top-10 right-10 w-16 h-16 bg-[#FFC107] rounded-full shadow-2xl"></div>
            
            <div>
              <span className="text-teal-400/60 text-[10px] font-bold uppercase tracking-widest mb-4 block">LIVE PRODUCT FEEL</span>
              <h2 className="text-4xl font-bold text-white leading-tight mb-6">More than a form.<br />More like an ecosystem.</h2>
              <p className="text-gray-400 mb-8 text-[15px] leading-relaxed">
                Total saved requests: <span className="text-teal-400 font-mono text-xl">{requests.length}</span>
              </p>
            </div>
            
            <div className="bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-sm">
              <h4 className="font-bold text-white mb-2 text-sm">AI request intelligence</h4>
              <p className="text-xs text-gray-400 leading-relaxed font-medium">
                Auto-categorization, urgency detection, rewrite suggestions, and trend snapshots.
              </p>
            </div>
          </div>
        </section>

        {/* --- Requests Grid --- */}
        <section className="py-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-12">
            <div>
              <h2 className="text-3xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">Community problems</h2>
              <p className="text-gray-500 mt-2 font-medium">Currently in motion across the platform</p>
            </div>
            <button className="bg-white border border-gray-200 px-8 py-3 rounded-full font-bold text-sm text-slate-700 hover:shadow-sm transition">
              View full feed
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {requests.map((req) => (
              <RequestCard 
                key={req.id}
                category={req.category}
                urgency={req.urgency}
                status={req.status}
                title={req.title}
                desc={req.desc}
                tags={req.tags}
                user={req.user}
                location={req.location}
                helpers={req.helpers}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-20 py-12 border-t border-gray-200 text-center">
        <p className="text-gray-400 text-[13px] font-medium">
          HelpHub AI • Premium Community Support Interface • Built with React & Tailwind
        </p>
      </footer>
    </div>
  );
}