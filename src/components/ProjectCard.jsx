import { useState, useEffect } from 'react';

export default function ProjectCard({ project, onUpdate, onDelete }) { // 👈 Added onDelete prop
  // Local state for auto-timer tracking
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [sessionSeconds, setSessionSeconds] = useState(0);

  // Auto-Timer running effect
  useEffect(() => {
    let interval = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setSessionSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  // Priority badge color mapping
  const priorityStyles = {
    high: 'bg-rose-50 text-rose-600 border-rose-200/60',
    medium: 'bg-amber-50 text-amber-600 border-amber-200/60',
    low: 'bg-slate-50 text-slate-500 border-slate-200/60'
  };

  const handleAdvanceStatus = () => {
    if (project.status === 'idea') onUpdate(project.id, { status: 'active', progress: 15 });
    else if (project.status === 'active') onUpdate(project.id, { status: 'done', progress: 100 });
  };

  const incrementProgress = () => {
    if (project.progress < 100) {
      const nextProgress = Math.min(project.progress + 20, 100);
      onUpdate(project.id, { 
        progress: nextProgress,
        status: nextProgress === 100 ? 'done' : 'active'
      });
    }
  };

  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', project.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleAddManualHour = (e) => {
    e.stopPropagation();
    const currentHours = Number(project.total_hours || 0);
    onUpdate(project.id, { total_hours: currentHours + 1.0 });
  };

  const handleToggleTimer = (e) => {
    e.stopPropagation();
    if (isTimerRunning) {
      const completedSessionHours = sessionSeconds / 3600;
      const currentHours = Number(project.total_hours || 0);
      
      onUpdate(project.id, { 
        total_hours: parseFloat((currentHours + completedSessionHours).toFixed(2)) 
      });
      setSessionSeconds(0);
    }
    setIsTimerRunning(!isTimerRunning);
  };

  const formatLiveSessionTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}m ${secs}s`;
  };

  // Custom alert prompt to prevent accidental deletions
  const handleDeleteClick = (e) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to delete "${project.title}"? This cannot be undone.`)) {
      onDelete(project.id);
    }
  };

  return (
    <div 
      draggable 
      onDragStart={handleDragStart} 
      className='bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] hover:border-slate-300 hover:shadow-md transition-all duration-200 group flex flex-col relative overflow-hidden active:opacity-50 cursor-grab'
    >
      {/* Top Accent Strip */}
      <div className='absolute top-0 left-0 right-0 h-1' style={{ background: project.color }} />
      
      {/* Title, Priority Tag & Delete Action Header Line */}
      <div className='flex items-start justify-between gap-3 mb-1.5 mt-1'>
        <div className='flex items-center gap-2 flex-1 min-w-0'>
          <h3 className='text-sm font-bold text-slate-800 leading-snug truncate group-hover:text-indigo-600 transition-colors duration-150'>
            {project.title}
          </h3>
          <span className={`text-[9px] uppercase tracking-wider font-bold px-1.5 py-0.5 border rounded-md shrink-0 select-none ${priorityStyles[project.priority || 'medium']}`}>
            {project.priority || 'medium'}
          </span>
        </div>

        {/* ✕ Trash / Delete Trigger Button */}
        <button 
          onClick={handleDeleteClick}
          className='text-slate-300 hover:text-rose-600 font-medium text-xs transition-colors duration-150 p-0.5 cursor-pointer rounded hover:bg-slate-50 shrink-0'
          title="Delete Project permanently"
        >
          ✕
        </button>
      </div>
      
      {project.description && (
        <p className='text-xs font-medium text-slate-400 mb-3 line-clamp-2 leading-relaxed'>
          {project.description}
        </p>
      )}

      {/* Time Tracker Block */}
      <div className='bg-slate-50/60 border border-slate-100 rounded-lg p-2 mb-3 mt-1 text-slate-600 flex flex-col gap-1.5'>
        <div className='flex items-center justify-between text-[11px] font-semibold'>
          <div className='flex items-center gap-1 text-slate-400'>
            <span>⏱️</span>
            <span>Logged: <strong className='text-slate-700 font-bold'>{project.total_hours || 0} hrs</strong></span>
          </div>
          
          {project.status !== 'done' && (
            <button 
              onClick={handleAddManualHour}
              className='text-[10px] text-indigo-600 hover:text-indigo-700 bg-white border border-slate-200 px-1.5 py-0.5 rounded shadow-3xs font-bold cursor-pointer transition-colors'
            >
              +1 hr
            </button>
          )}
        </div>

        {project.status === 'active' && (
          <div className='flex items-center justify-between border-t border-slate-200/40 pt-1.5'>
            <span className={`text-[10px] font-medium tracking-wide ${isTimerRunning ? 'text-indigo-600 animate-pulse font-bold' : 'text-slate-400'}`}>
              {isTimerRunning ? `Session: ${formatLiveSessionTime(sessionSeconds)}` : 'Timer Standby'}
            </span>
            <button
              onClick={handleToggleTimer}
              className={`text-[10px] px-2 py-0.5 rounded font-bold cursor-pointer transition-colors shadow-3xs border
                ${isTimerRunning 
                  ? 'bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100' 
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              {isTimerRunning ? '⏹️ Stop' : '▶️ Track'}
            </button>
          </div>
        )}
      </div>
      
      {/* Footer Metrics Tags Row */}
      <div className='flex flex-wrap items-center justify-between gap-3 mt-auto pt-2 border-t border-slate-100'>
        <div className='flex gap-1 flex-wrap max-w-[60%]'>
          {project.tags?.map(tag => (
            <span key={tag} className='text-[10px] font-bold px-2 py-0.5 bg-slate-50 border border-slate-200/60 text-slate-500 rounded-md shadow-3xs'>
              {tag}
            </span>
          ))}
        </div>
        
        {project.status === 'active' && (
          <button 
            onClick={(e) => { e.stopPropagation(); incrementProgress(); }}
            className='flex items-center gap-2 group/bar cursor-pointer bg-slate-50 border border-slate-100 hover:border-slate-300 rounded-lg p-1 px-1.5 transition-all'
            title="Click to bump progress +20%"
          >
            <div className='w-10 h-1.5 bg-slate-200/70 rounded-full overflow-hidden'>
              <div className='h-full rounded-full transition-all duration-300' style={{ width: `${project.progress}%`, background: project.color }} />
            </div>
            <span className='text-[10px] font-bold text-slate-500 group-hover/bar:text-indigo-600'>{project.progress}%</span>
          </button>
        )}
      </div>
    </div>
  );
}