import { ChevronUp, RotateCcw } from 'lucide-react';
import React from 'react';

export function StateDemo() {
  const [count, setCount] = React.useState(0);
  const [step, setStep] = React.useState(1);

  const mood = count >= 10 ? '🔥 Hot' : count >= 5 ? '✨ Warm' : '❄️ Cold';

  return (
    <div className='grid gap-6 lg:grid-cols-[1.1fr_0.9fr]'>
      <div className='space-y-4'>
        <p>
          <span className='code-pill rounded bg-slate-800 px-2 py-1 text-xs'>
            useState
          </span>{' '}
          stores local component data. It is private to this component and
          disappears if the component unmounts.
        </p>
        <ul className='space-y-2 text-slate-300'>
          <li>State updates are async; React batches them for performance.</li>
          <li>
            Derived values (like mood) come from state, not stored separately.
          </li>
          <li>
            Each state hook is independent: count and step change separately.
          </li>
        </ul>
      </div>
      <div className='rounded-2xl border border-slate-700/60 bg-base-800 p-5'>
        <div className='flex items-center justify-between'>
          <p className='text-sm text-slate-400'>Local Counter</p>
          <button
            className='flex items-center gap-2 rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300 hover:border-teal-400'
            onClick={() => {
              setCount(0);
              setStep(1);
            }}
          >
            <RotateCcw className='h-4 w-4' /> Reset
          </button>
        </div>
        <div className='mt-4 flex items-center justify-between'>
          <div>
            <p className='text-3xl font-semibold text-slate-100'>{count}</p>
            <p className='text-xs text-slate-400'>Mood: {mood}</p>
          </div>
          <button
            className='flex items-center gap-2 rounded-full bg-teal-500/20 px-4 py-2 text-sm font-semibold text-teal-200 hover:bg-teal-500/30'
            onClick={() => setCount(prev => prev + step)}
          >
            <ChevronUp className='h-4 w-4' /> +{step}
          </button>
        </div>
        <div className='mt-4 flex flex-wrap gap-2'>
          {[1, 2, 3].map(value => (
            <button
              key={value}
              className={`rounded-full px-3 py-1 text-xs ${
                step === value
                  ? 'bg-teal-500/30 text-teal-100'
                  : 'border border-slate-700 text-slate-300'
              }`}
              onClick={() => setStep(value)}
            >
              Step {value}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
