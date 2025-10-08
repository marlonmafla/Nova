// Shared
import { ISearchBar } from '@/shared/interfaces/inputs/ISearchBar';
import React, { forwardRef } from 'react';
const SearchBar = forwardRef<HTMLInputElement, ISearchBar>(
  ({ placeholder, type, accept, action, required, disabled, hidden, value }, ref) => {
    return (
      // Input para búsqueda
      <input
        className={`
          border border-[var(--negro-100)] text-[var(--color-300)] ${disabled && required == false ? 'bg-[var(--negro-300)]' : 'bg-[var(--negro-400)]'} w-80 max-w-full h-10 shadow-[var(--shadow-gold-mini)] px-4 rounded-sm
          focus:border-[var(--color-600)] focus:outline-none focus:text-[var(--color-400)] focus:shadow-[var(--shadow-gold-soft)]
        `}
        type={type}
        accept={accept}
        ref={ref}
        onChange={action}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        hidden={hidden}
        defaultValue={value}
      />
    );
  }
);

export default SearchBar;
