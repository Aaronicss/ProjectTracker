import { Link, useLocation } from 'react-router-dom';
import { supabase } from '../lib/supabase'; // Import the client connector

const navItems = [
  { path: '/board',      label: 'Projects',        icon: '📋' },
  { path: '/logs',       label: 'Daily Log',       icon: '📓' },
  { path: '/files',      label: 'File Vault',      icon: '📁' },
  { path: '/randomizer', label: 'Idea Engine',     icon: '🎲' },
];

export default function Sidebar() {
  const { pathname } = useLocation();

  // Handle killing active token session
  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <aside className='w-64 bg-white border-r border-slate-200/60 flex flex-col h-full shrink-0 shadow-[1px_0_0_0_rgba(0,0,0,0.02)]'>
      <div className='p-6 border-b border-slate-100 flex flex-col gap-0.5'>
        <div className='flex items-center gap-2'>
          <div className='w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-xs text-white font-bold shadow-xs shadow-indigo-500/20'>
            P
          </div>
          <h1 className='font-bold text-slate-900 tracking-tight text-base'>ProjectTracker</h1>
        </div>
        <p className='text-[11px] font-medium text-slate-400 pl-8'>Your command center</p>
      </div>
      
      <nav className='flex-1 p-4 space-y-1'>
        {navItems.map(item => {
          const isActive = pathname === item.path;
          return (
            <Link 
              key={item.path} 
              to={item.path}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
                ${isActive 
                  ? 'bg-indigo-50 text-indigo-600 shadow-2xs shadow-indigo-500/5' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
            >
              <span className={`text-base transition-transform duration-200 group-hover:scale-110 ${isActive ? 'scale-105' : 'opacity-80'}`}>
                {item.icon}
              </span> 
              <span>{item.label}</span>
              {isActive && <div className='ml-auto w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse' />}
            </Link>
          );
        })}
      </nav>

      {/* Upgraded Footer Section incorporating Sign Out Button */}
      <div className='p-4 border-t border-slate-100 space-y-2'>
        <button 
          onClick={handleSignOut}
          className='w-full flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-rose-600 bg-slate-50 hover:bg-rose-50 border border-slate-200/40 hover:border-rose-100 p-2.5 rounded-xl transition-all cursor-pointer justify-center'
        >
          👋 Sign Out of Account
        </button>
        
        <div className='bg-slate-50/50 rounded-xl p-2.5 text-center border border-slate-100'>
          <div className='flex items-center justify-center gap-1.5 text-[10px] font-bold text-emerald-600 uppercase tracking-wide'>
            <span className='w-1.5 h-1.5 rounded-full bg-emerald-500 block animate-pulse' />
            Secure Session Active
          </div>
        </div>
      </div>
    </aside>
  );
}