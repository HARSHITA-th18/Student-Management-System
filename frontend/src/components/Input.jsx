import { useId } from 'react';

export default function Input({
  label,
  id,
  error,
  hint,
  children,
  as: Element = 'input',
  className = '',
  ...props
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const messageId = `${inputId}-message`;

  return (
    <div className="w-full">
      {label && <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-slate-700">{label}</label>}
      {Element === 'input' ? (
        <input
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error || hint ? messageId : undefined}
          className={`w-full rounded-xl border bg-white px-3 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 ${error ? 'border-red-300' : 'border-slate-200'} ${className}`}
          {...props}
        />
      ) : (
        <Element
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error || hint ? messageId : undefined}
          className={`w-full rounded-xl border bg-white px-3 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 ${error ? 'border-red-300' : 'border-slate-200'} ${className}`}
          {...props}
        >
          {children}
        </Element>
      )}
      {(error || hint) && <p id={messageId} className={`mt-1 text-xs ${error ? 'text-red-600' : 'text-slate-500'}`}>{error || hint}</p>}
    </div>
  );
}