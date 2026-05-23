import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { supabase } from './lib/supabase';

import Sidebar from './components/Sidebar';
import Auth from './pages/Auth';
import Board from './pages/Board';
import Logs from './pages/Logs';
import Files from './pages/Files';
import Randomizer from './pages/Randomizer';

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Snag initial access validation token state on startup mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    // 2. Open an ongoing real-time broadcast stream mapping auth context shifts
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className='min-h-screen w-full flex flex-col items-center justify-center bg-slate-50 text-slate-400 gap-3'>
        <div className='w-6 h-6 border-2 border-slate-300 border-t-indigo-600 rounded-full animate-spin' />
        <span className='text-xs font-semibold tracking-wide'>Authenticating runtime parameters...</span>
      </div>
    );
  }

  // Gateway Protection check block: If unauthenticated, redirect to Auth window panel screen
  if (!session) {
    return <Auth />;
  }

  return (
    <BrowserRouter>
      <div className='flex h-screen bg-slate-50 text-slate-900 antialiased'>
        <Sidebar />
        
        <main className='flex-1 overflow-y-auto'>
          <Routes>
            <Route path='/' element={<Navigate to='/board' />} />
            <Route path='/board' element={<Board />} />
            <Route path='/logs' element={<Logs />} />
            <Route path='/files' element={<Files />} />
            <Route path='/randomizer' element={<Randomizer />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}