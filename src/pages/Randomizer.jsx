import { useState } from 'react';

const IDEAS = [
  { title: 'AI study buddy', tags: ['AI', 'Education'], desc: 'Adaptive flashcards that learn your weak spots' },
  { title: 'Finance health bot', tags: ['Finance', 'AI'], desc: 'Nudges you when spending patterns look off' },
  { title: 'Green habit tracker', tags: ['Environment', 'Health'], desc: 'Log eco actions and see your yearly carbon impact' },
  { title: 'Dev tools marketplace', tags: ['Dev tools'], desc: 'Curated CLIs with ratings and install commands' },
  { title: 'Social savings challenge', tags: ['Social', 'Finance'], desc: 'Group savings goals with gamified milestones' },
  { title: 'Solo RPG companion', tags: ['Gaming', 'AI'], desc: 'AI dungeon master for tabletop RPGs' },
]; // 

export default function Randomizer() {
  const [idea, setIdea] = useState(null); // 
  const [saved, setSaved] = useState([]); // 

  function spin() {
    const pick = IDEAS[Math.floor(Math.random() * IDEAS.length)]; // 
    setIdea(pick); // 
  }

  return (
    <div className='p-8 max-w-2xl mx-auto'>
      <div className="mb-6">
        <h2 className='text-xl font-bold text-gray-900 tracking-tight'>Idea Randomizer</h2>
        <p className='text-xs text-gray-500 mt-0.5'>Break out of writer's block instantly</p>
      </div>

      <div className='bg-white border border-gray-200 rounded-2xl p-8 text-center mb-6 shadow-xs'>
        <p className='text-xs font-semibold tracking-wider text-gray-400 uppercase mb-2'>your next big idea</p> {/*  */}
        <h2 className='text-lg font-bold text-gray-900 mb-2'>
          {idea ? idea.title : 'Hit spin to generate'} {/*  */}
        </h2>
        <p className='text-sm text-gray-500 mb-6 max-w-md mx-auto leading-relaxed'>
          {idea ? idea.desc : 'Pick categories below, then spin'} {/*  */}
        </p>
        
        <button 
          onClick={spin}
          className='bg-gray-900 hover:bg-gray-800 text-white text-xs font-medium px-5 py-2.5 rounded-xl transition-all shadow-xs'
        >
          🎲 Spin idea
        </button>

        {idea && (
          <button onClick={() => setSaved(prev => [idea, ...prev])} // 
            className='block mx-auto text-xs font-medium text-gray-400 hover:text-gray-600 mt-4 transition-colors'
          >
            + Save idea
          </button>
        )}
      </div>

      {saved.length > 0 && (
        <div className='space-y-2'>
          <h3 className='text-sm font-semibold text-gray-700 mb-3'>Saved ideas</h3> {/*  */}
          {saved.map((s, i) => (
            <div key={i} className='bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm font-medium text-gray-800 shadow-3xs'>
              {s.title} {/*  */}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}