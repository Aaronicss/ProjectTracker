import { useState } from 'react';

const COLOR_OPTIONS = ['#6366f1', '#f59e0b', '#10b981', '#ec4899', '#3b82f6', '#8b5cf6'];
const PRIORITIES = ['low', 'medium', 'high'];

export default function NewProjectModal({ isOpen, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState('#6366f1');
  const [tagsInput, setTagsInput] = useState('');
  const [priority, setPriority] = useState('medium');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const tagsArray = tagsInput
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    onSave({
      title: title.trim(),
      description: description.trim(),
      status: 'idea',
      priority: priority, // Assign the modal selection state
      color,
      tags: tagsArray,
      progress: 0,
      total_hours: 0.0
    });

    setTitle('');
    setDescription('');
    setColor('#6366f1');
    setTagsInput('');
    setPriority('medium');
    onClose();
  };

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
      <div className='absolute inset-0 bg-slate-900/40 backdrop-blur-xs' onClick={onClose} />
      
      <div className='bg-white w-full max-w-md rounded-2xl border border-slate-200 shadow-xl relative z-10 overflow-hidden transform transition-all duration-150'>
        <div className='p-6 border-b border-slate-100 flex items-center justify-between'>
          <div>
            <h3 className='text-base font-bold text-slate-900'>Create New Project</h3>
            <p className='text-xs text-slate-400 mt-0.5'>Add a fresh blueprint to your workspace pool</p>
          </div>
          <button onClick={onClose} className='text-slate-400 hover:text-slate-600 font-medium text-sm cursor-pointer p-1'>✕</button>
        </div>

        <form onSubmit={handleSubmit} className='p-6 space-y-4'>
          <div>
            <label className='block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5'>Project Title *</label>
            <input 
              type='text' required value={title} onChange={e => setTitle(e.target.value)}
              placeholder='e.g., Cryptography Engine, Portfolio v2'
              className='w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 bg-slate-50 focus:bg-white focus:outline-indigo-500 transition-colors'
            />
          </div>

          <div>
            <label className='block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5'>Brief Description</label>
            <textarea 
              value={description} onChange={e => setDescription(e.target.value)}
              placeholder='What problem does this solve? What tech will you use?'
              className='w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 bg-slate-50 focus:bg-white focus:outline-indigo-500 transition-colors h-16 resize-none'
            />
          </div>

          {/* Dynamic Priority Segment Selectors */}
          <div>
            <label className='block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5'>Ticket Priority Level</label>
            <div className='grid grid-cols-3 gap-2'>
              {PRIORITIES.map((p) => (
                <button
                  key={p} type='button' onClick={() => setPriority(p)}
                  className={`capitalize text-xs font-semibold py-2 rounded-xl border transition-all cursor-pointer text-center
                    ${priority === p 
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs' 
                      : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className='block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5'>Tags (comma separated)</label>
            <input 
              type='text' value={tagsInput} onChange={e => setTagsInput(e.target.value)}
              placeholder='e.g., React, Supabase, AI'
              className='w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 bg-slate-50 focus:bg-white focus:outline-indigo-500 transition-colors'
            />
          </div>

          <div>
            <label className='block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5'>Accent Palette Color</label>
            <div className='flex gap-2.5 pt-1'>
              {COLOR_OPTIONS.map(c => (
                <button
                  key={c} type='button' onClick={() => setColor(c)}
                  className={`w-6 h-6 rounded-full border transition-transform cursor-pointer hover:scale-110 ${color === c ? 'scale-110 ring-2 ring-offset-2 ring-slate-800' : 'border-black/5'}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <div className='flex items-center justify-end gap-2 pt-4 border-t border-slate-100 mt-6'>
            <button type='button' onClick={onClose} className='px-4 py-2.5 text-xs font-bold text-slate-500 hover:text-slate-800 rounded-xl hover:bg-slate-50 cursor-pointer'>
              Cancel
            </button>
            <button type='submit' className='px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-all shadow-xs cursor-pointer'>
              Initialize Idea
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}