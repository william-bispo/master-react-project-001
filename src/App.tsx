import { Atom, Boxes, GitMerge, Lightbulb } from 'lucide-react';
import { useAppContext } from './context/AppContext';
import { Section } from './components/Section';
import { StateDemo } from './components/StateDemo';
import { ContextDemo } from './components/ContextDemo';
import { ReducerDemo } from './components/ReducerDemo';

const accenGlow = {
  teal: 'shadow-[0_0_60px_rgba(45,212,191,0.25)]',
  amber: 'shadow-[0_0_60px_rgba(251,191,36,0.25)]',
  rose: 'shadow-[0_0_60px_rgba(244,114,182,0.25)]',
} as const;

export function App() {
  const { focusMode, accent } = useAppContext();

  return (
    <div className='min-h-screen px-4 py-10 md:px-8'>
      <header
        className={`mx-auto flex max-w-5xl flex-col gap-4 rounded-4xl border border-slate-700/60 bg-base-800/70 p-8 ${
          accenGlow[accent]
        }`}
      >
        <div className='flex flex-wrap items-center justify-between gap-4'>
          <div>
            <p className='text-xs uppercase tracking-[0.3em] text-slate-400'>
              React foundations
            </p>
            <h1 className='mt-2 text-3xl font-semibold text-slate-50 md:text-4xl'>
              State, Context & Reducer Lab
            </h1>
            <p className='mt-2 max-w-2xl text-sm text-slate-300'>
              Play with each concept, read the notes, and inspect the code to
              see how state flows across a React app.
            </p>
          </div>
          <div className='flex items-center gap-3 rounded-2xl border border-slate-700/60 bg-base-900 px-4 text-xs text-slate-300'>
            <Lightbulb className='h-4 w-4 text-teal-300' />
            Focus mode is {focusMode ? 'enabled' : 'disabled'} (from Context)
          </div>
        </div>
      </header>

      <main className='mx-auto mt-10 flex max-w-5xl flex-col gap-8'>
        <Section
          title='Local component state'
          eyebrow='State'
          icon={<Atom className='h-5 w-5' />}
        >
          <StateDemo />
        </Section>

        <Section
          title='Shared data without prop drilling'
          eyebrow='Context'
          icon={<Boxes className='h-5 w-5' />}
        >
          <ContextDemo />
        </Section>

        <Section
          title='Predictable state transitions'
          eyebrow='Reducer'
          icon={<GitMerge className='h-5 w-5' />}
        >
          <ReducerDemo />
        </Section>

        <section className='rounded-3xl border border-slate-700/60 bg-base-800/70 p-6 text-sm text-slate-300'>
          <h3 className='text-lg font-semibold text-slate-100'>
            When to use each
          </h3>
          <div className='mt-4 grid gap-4 md:grid-cols-3'>
            <div className='rounded-2xl border border-slate-700/60 bg-base-900 p-4'>
              <p className='font-semibold text-slate-100'>useState</p>
              <p className='mt-2 text-xs text-slate-400'>
                Best for local, isolated values: form inputs, toggles, counters.
              </p>
            </div>
            <div className='rounded-2xl border border-slate-700/60 bg-base-900 p-4'>
              <p className='font-semibold text-slate-100'>useContext</p>
              <p className='mt-2 text-xs text-slate-400'>
                Use when many components need the same data: theme, auth,
                locale.
              </p>
            </div>
            <div className='rounded-2xl border border-slate-700/60 bg-base-900 p-4'>
              <p className='font-semibold text-slate-100'>useReducer</p>
              <p className='mt-2 text-xs text-slate-400'>
                Ideal for comples updates with many action types.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
