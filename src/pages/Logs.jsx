import { useState } from 'react';
import { useProjects } from '../hooks/useProjects';
import { useLogs } from '../hooks/useLogs';

const MOODS = ['🎯', '🔥', '🤔', '😴']; // 

export default function Logs() {
  const { projects } = useProjects(); // 
  const { logs, addLog } = useLogs(); // 
  const [text, setText] = useState(''); // 
  const [mood, setMood] = useState('🎯'); // 
  const [projectId, setProjectId] = useState(''); // 

  async function handleSubmit() {
    if (!text.trim() || !projectId) return; // 
    await addLog({ project_id: projectId, content: text, mood }); // 
    setText(''); // 
  }

  return (
    <div className='p-8 max-w-2xl mx-auto'>
      <div className="mb-6">
        <h2 className='text-xl font-bold text-gray-900 tracking-tight'>Daily Log</h2>
        <p className='text-xs text-gray-500 mt-0.5'>Document your daily technical builds</p>
      </div>

      {/* Input Panel */}
      <div className='bg-white border border-gray-200 rounded-2xl p-5 mb-6 shadow-xs'>
        <div className='flex justify-between items-center mb-4'>
          <span className='text-sm font-semibold text-gray-700'>Log entry</span>
          <div className='flex gap-1.5'>
            {MOODS.map(m => (
              <button 
                key={m} 
                onClick={() => setMood(m)}
                className={`w-8 h-8 rounded-lg border text-sm transition-all
                  ${mood === m ? 'border-gray-900 bg-gray-50' : 'border-gray-200 hover:bg-gray-50'}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <select 
          value={projectId} 
          onChange={e => setProjectId(e.target.value)}
          className='w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 mb-3 bg-white focus:outline-gray-400'
        >
          <option value=''>Select project...</option>
          {projects.map(p => (
            <option key={p.id} value={p.id}>{p.title}</option>
          ))}
        </select>

        <textarea 
          value={text} 
          onChange={e => setText(e.target.value)}
          placeholder='What configuration or feature did you implement today?'
          className='w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 mb-4 resize-none h-24 focus:outline-gray-400' 
        />
        
        <button 
          onClick={handleSubmit}
          className='bg-gray-900 hover:bg-gray-800 text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-all shadow-xs'
        >
          Save entry
        </button>
      </div>

      {/* Logs Stream */}
      <div className='space-y-4'>
        {logs.map(log => (
          <div key={log.id} className='bg-white border border-gray-200 rounded-xl p-5 shadow-2xs'>
            <div className='flex gap-2 items-center text-xs text-gray-400 mb-2'>
              <span className='text-blue-600 font-semibold bg-blue-50 px-2 py-0.5 rounded-md'>
                {projects.find(p => p.id === log.project_id)?.title || 'Unknown Project'}
              </span>
              <span>•</span>
              <span>{new Date(log.created_at).toLocaleDateString()}</span>
              <span>•</span>
              <span>{log.mood}</span>
            </div>
            <p className='text-sm text-gray-700 leading-relaxed'>{log.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}