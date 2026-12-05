import React from 'react';

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}

export function FormField({
  id,
  label,
  required,
  error,
  children,
}: FormFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        style={{
          display: 'block',
          fontSize: '10px',
          letterSpacing: '0.2em',
          color: '#cbd5e1',
          textTransform: 'uppercase',
          marginBottom: '6px',
        }}
      >
        {label} {required ? '*' : ''}
      </label>
      {children}
      {error && (
        <p
          style={{
            marginTop: '5px',
            fontSize: '10px',
            letterSpacing: '0.1em',
            color: '#f87171',
            textTransform: 'uppercase',
          }}
        >
          {error}
        </p>
      )}
    </div>
  );
}