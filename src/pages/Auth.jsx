import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function Auth() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuth = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    if (isSignUp) {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) setErrorMsg(error.message);
      else alert('Check your inbox for a confirmation email link!');
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setErrorMsg(error.message);
    }
    setLoading(false);
  };

  return (
    <div className='min-h-screen w-full flex items-center justify-center bg-slate-50 px-4'>
      <div className='w-full max-w-sm bg-white border border-slate-200 rounded-2xl shadow-xl p-8 flex flex-col'>
        
        {/* Header Branding */}
        <div className='text-center mb-6'>
          <div className='w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-sm text-white font-bold mx-auto mb-3 shadow-md shadow-indigo-500/20'>
            P
          </div>
          <h2 className='text-xl font-bold text-slate-900 tracking-tight'>
            {isSignUp ? 'Create your workspace' : 'Welcome back'}
          </h2>
          <p className='text-xs text-slate-400 mt-1'>
            {isSignUp ? 'Sign up to start tracking milestones' : 'Log in to manage your command center'}
          </p>
        </div>

        {/* Error Notification Alert Banner */}
        {errorMsg && (
          <div className='bg-rose-50 border border-rose-100 text-rose-600 text-xs font-semibold p-3 rounded-xl mb-4 text-center'>
            ⚠️ {errorMsg}
          </div>
        )}

        {/* Credentials Form Layout */}
        <form onSubmit={handleAuth} className='space-y-4'>
          <div>
            <label className='block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5'>Email Address</label>
            <input 
              type='email' required value={email} onChange={e => setEmail(e.target.value)}
              placeholder='you@example.com'
              className='w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 bg-slate-50 focus:bg-white focus:outline-indigo-500 transition-all'
            />
          </div>

          <div>
            <label className='block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5'>Password</label>
            <input 
              type='password' required value={password} onChange={e => setPassword(e.target.value)}
              placeholder='••••••••'
              className='w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 bg-slate-50 focus:bg-white focus:outline-indigo-500 transition-all'
            />
          </div>

          <button 
            type='submit' disabled={loading}
            className='w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-400 text-white text-xs font-bold rounded-xl transition-all shadow-xs cursor-pointer text-center mt-2'
          >
            {loading ? 'Processing transaction...' : isSignUp ? 'Create Secure Account' : 'Sign In'}
          </button>
        </form>

        {/* Interface Switch Mode Link */}
        <div className='text-center mt-6 pt-4 border-t border-slate-100'>
          <button 
            onClick={() => { setIsSignUp(!isSignUp); setErrorMsg(''); }}
            className='text-xs font-semibold text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer'
          >
            {isSignUp ? 'Already have an account? Log In' : "Don't have an account? Sign Up"}
          </button>
        </div>

      </div>
    </div>
  );
}