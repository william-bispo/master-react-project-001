import React from 'react';

export function Section({
  title,
  eyebrow,
  icon,
  children,
}: {
  title: string;
  eyebrow: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className='glass rounded-3xl p-6 md:p-8'>
      <div className='flex flex-wrap items-center gap-3'>
        <div className='flex h-11 w-11 items-center justify-center rounded-2xl bg-base-600 text-teal-200'>
          {icon}
        </div>
        <div>
          <p className='text-xs uppercase tracking-[0.2em] text-slate-400'>
            {eyebrow}
          </p>
          <h2 className='text-2xl font-semibold text-slate-50'>{title}</h2>
        </div>
      </div>
      <div className='mt-6 space-y-6 text-sm text-slate-200'>{children}</div>
    </section>
  );
}
