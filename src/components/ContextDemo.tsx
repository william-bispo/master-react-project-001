import { Sparkles, SwitchCamera } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const accentStyles = {
  teal: 'from-teal-400/30 to-cyan-400/20 text-teal-200',
  amber: 'from-amber-400/30 to-orange-400/20 text-amber-200',
  rose: 'from-rose-400/30 to-pink-400/20 text-rose-200',
} as const;

export function ContextDemo() {
  const { focusMode, accent, toggleFocus, setAccent } = useAppContext();

  return (
    <div className='grid gap-6 lg:grid-cols-[1.1fr_0.9fr]'>
      <div className='space-y-4'>
        <p>
          <span className='code-pill rounded bg-slate-800 px-2 py-1 text-xs'>
            Context
          </span>{' '}
          shares data accross many components without prop drilling. Think of it
          as an app-level channel.
        </p>
        <ul className='space-y-2 text-slate-300'>
          <li>Providers own the state and expose values + functions.</li>
          <li>Consumers read it via useContext, anywhere in the tree.</li>
          <li>Great for themes, auth, locale, or global UI toggles.</li>
        </ul>
      </div>
      <div className='rounded-2xl border border-slate-700/60 bg-base-800 p-5'>
        <div className='flex items-center justify-between'>
          <p className='text-sm text-slate-400'>Shared context</p>
          <button
            className='flex items-center gap-2 rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300 hover:border-teal-400'
            onClick={toggleFocus}
          >
            <SwitchCamera className='h-4 w-4' /> Focus{' '}
            {focusMode ? 'On' : 'Off'}
          </button>
        </div>
        <div
          className={`mt-4 rounded-2xl border border-slate-700/60 -bg-linear-to-br p-4 ${accentStyles[accent]}`}
        >
          <div className='flex items-center gap-2 text-sm'>
            <Sparkles className='h-4 w-4' />
            <span>Accent: {accent}</span>
          </div>
          <p className='mt-2 text-xs text-slate-200/80'>
            components anywhere can read value without props.
          </p>
        </div>
        <div className='mt-4 flex-wrap gap-2'>
          {(['teal', 'amber', 'rose'] as const).map(choice => (
            <button
              key={choice}
              className={`rounded-full px-3 py-1 text-xs ${
                accent === choice
                  ? 'bg-slate-100 text-slate-900'
                  : 'border border-slate-700 text-slate-300'
              }`}
              onClick={() => setAccent(choice)}
            >
              {choice}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
