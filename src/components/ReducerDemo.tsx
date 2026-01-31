import { CheckCircle2, Plus, Trash2 } from 'lucide-react';
import React from 'react';

type Task = {
  id: string;
  title: string;
  done: boolean;
};

type State = {
  tasks: Task[];
};

type Action =
  | { type: 'add'; title: string }
  | { type: 'toggle'; id: string }
  | { type: 'remove'; id: string }
  | { type: 'clear' };

const initialState: State = {
  tasks: [
    { id: '1', title: 'Map the state shape', done: true },
    { id: '2', title: 'Write reducer cases', done: false },
  ],
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'add': {
      const next: Task = {
        id: crypto.randomUUID(),
        title: action.title,
        done: false,
      };
      return { ...state, tasks: [next, ...state.tasks] };
    }

    case 'toggle': {
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.id ? { ...task, done: !task.done } : task,
        ),
      };
    }

    case 'remove': {
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.id),
      };
    }

    case 'clear': {
      return { ...state, tasks: [] };
    }

    default: {
      return state;
    }
  }
}

export function ReducerDemo() {
  const [state, dispatch] = React.useReducer(reducer, initialState);
  const [draft, setDraft] = React.useState('');

  const completed = state.tasks.filter(task => task.done).length;

  return (
    <div className='grid gap-6 lg:grid-cols-[1.1fr_0.9fr]'>
      <div className='space-y-4'>
        <p>
          <span className='code-pill rounded bg-slate-800 px-2 py-1 text-xs'>
            useReducer
          </span>{' '}
          manages complex state updates in one predictable function. Actions are
          plain objects describing what happened.
        </p>
        <ul className='space-y-2 text-slate-300'>
          <li>Great for many reated state transitions.</li>
          <li>Reducer is a pure function: same input → same output.</li>
          <li>Actions document intent for debugging ans testing.</li>
        </ul>
      </div>
      <div className='rounded-2xl border border-slate-700/60 bg-base-800 p-5'>
        <div className='flex items-center justify-between'>
          <p className='flex items-center text-slate-400'>
            Tasks ({completed}/{state.tasks.length})
          </p>
          <button
            className='rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300 hover:border-rose-400'
            onClick={() => dispatch({ type: 'clear' })}
          >
            Clear
          </button>
        </div>
        <div className='mt-4 flex gap-2'>
          <input
            value={draft}
            onChange={event => setDraft(event.target.value)}
            placeholder='Add reducer action'
            className='w-full rounded-xl border border-slate-700/60 bg-base-900 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/60'
          />
          <button
            className='flex items-center gap-2 rounded-xl bg-teal-500/20 px-3 text-sm text-teal-200'
            onClick={() => {
              if (!draft.trim()) return;
              dispatch({ type: 'add', title: draft.trim() });
              setDraft('');
            }}
          >
            <Plus className='h-4 w-4' /> Add
          </button>
        </div>
        <div className='mt-4 space-y-2'>
          {state.tasks.map(task => (
            <div
              key={task.id}
              className='flex items-center justify-between rounded-xl border border-slate-700/60 bg-base-900 px-3 py-2'
            >
              <button
                className={`flex items-center gap-2 text-left text-sm ${
                  task.done ? 'text-slate-400 line-through' : 'text-slate-100'
                }`}
                onClick={() => dispatch({ type: 'toggle', id: task.id })}
              >
                <CheckCircle2 className='h-4 w-4 text-teal-300' />
                {task.title}
              </button>
              <button
                className='text-slate-500 hover:text-rose-300'
                onClick={() => dispatch({ type: 'remove', id: task.id })}
              >
                <Trash2 className='h-4 w-5' />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
