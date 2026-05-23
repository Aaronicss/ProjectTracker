import { useState } from 'react';
import { useProjects } from '../hooks/useProjects';
import ProjectCard from '../components/ProjectCard';
import NewProjectModal from '../components/NewProjectModal';

const STATUSES = ['idea', 'active', 'done'];
const LABELS = { idea: 'Ideas', active: 'In Progress', done: 'Completed' };
const BORDER_COLORS = { idea: 'border-t-amber-400', active: 'border-t-indigo-500', done: 'border-t-emerald-500' };
const BG_DOTS = { idea: 'bg-amber-400', active: 'bg-indigo-500', done: 'bg-emerald-500' };

export default function Board() {
  const { projects, loading, updateProject, addProject, deleteProject } = useProjects();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Essential: Allows a drop to happen by preventing default browser restrictions
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Triggered when a card is dropped into a specific column status lane
  const handleDrop = async (e, targetStatus) => {
    e.preventDefault();
    const projectId = e.dataTransfer.getData('text/plain');
    if (!projectId) return;

    // Determine smart updates based on where it dropped
    let updates = { status: targetStatus };
    if (targetStatus === 'done') {
      updates.progress = 100;
    } else if (targetStatus === 'idea') {
      updates.progress = 0;
    } else if (targetStatus === 'active') {
      // Find the project to see if it already has progress, otherwise initialize it to 15%
      const project = projects.find(p => p.id === projectId);
      if (project && (project.progress === 0 || project.progress === 100)) {
        updates.progress = 15;
      }
    }

    // Instantly sync the drop destination change back to Supabase!
    await updateProject(projectId, updates);
  };

  if (loading) {
    return (
      <div className='p-8 flex flex-col items-center justify-center h-full text-slate-400 gap-3'>
        <div className='w-6 h-6 border-2 border-slate-300 border-t-indigo-600 rounded-full animate-spin' />
        <span className='text-xs font-medium tracking-wide'>Retrieving workspace blueprints...</span>
      </div>
    );
  }

  return (
    <div className='p-8 max-w-[1400px] mx-auto min-h-screen flex flex-col relative'>
      <NewProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={addProject} 
      />

      {/* Top Header Dashboard Bar */}
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200/60'>
        <div>
          <h2 className='text-2xl font-bold text-slate-900 tracking-tight'>WORKSPACE MANAGEMENT</h2>
          <p className='text-xs font-medium text-slate-400 mt-0.5'>Drag and drop cards between lanes to update status</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className='inline-flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all shadow-xs hover:shadow-md cursor-pointer shrink-0'
        >
          <span>+</span> New Project Idea
        </button>
      </div>

      {/* Kanban Board Grid */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 items-start flex-1'>
        {STATUSES.map(status => {
          const filteredProjects = projects.filter(p => p.status === status);
          
          return (
            <div 
              key={status} 
              onDragOver={handleDragOver} // Tells the browser this column accepts items
              onDrop={(e) => handleDrop(e, status)} // Executes database shift on drop action
              className={`bg-slate-100/40 border border-slate-200/50 rounded-2xl p-4 flex flex-col min-h-[650px] border-t-4 ${BORDER_COLORS[status]} shadow-xs transition-colors duration-150 hover:bg-slate-100/70`}
            >
              {/* Lane Info */}
              <div className='flex items-center justify-between mb-4 pb-2 border-b border-slate-200/40 px-1 select-none'>
                <div className='flex items-center gap-2'>
                  <span className={`w-2 h-2 rounded-full ${BG_DOTS[status]}`} />
                  <span className='text-xs font-bold uppercase tracking-wider text-slate-500'>
                    {LABELS[status]}
                  </span>
                </div>
                <span className='text-xs font-bold text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded-full shadow-3xs'>
                  {filteredProjects.length}
                </span>
              </div>

              {/* Task Cards Container Lane */}
              <div className='space-y-3 flex-1 overflow-y-auto max-h-[600px] pr-1'>
                {filteredProjects.map(project => (
                  <ProjectCard 
                    key={project.id} 
                    project={project} 
                    onUpdate={updateProject}
                    onDelete={deleteProject} 
                  />
                ))}

                {filteredProjects.length === 0 && (
                  <div className='text-center py-20 border border-dashed border-slate-300/60 rounded-xl bg-white/40 flex flex-col items-center justify-center px-4 pointer-events-none'>
                    <span className='text-xl mb-1 opacity-40'>📥</span>
                    <p className='text-xs font-semibold text-slate-400'>Drop tasks here</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}