import React from 'react';
import { ISelectInputsProps } from '@/shared/interfaces/selectInputs/ISelectInputProps';

const SelectInput = React.forwardRef<HTMLSelectElement, Omit<ISelectInputsProps, 'ref'>>(
  ({ id, options, action, disabled }, ref) => {
    return (
      <select
        id={id}
        ref={ref}
        onChange={action}
        className="
          border border-[var(--negro-100)] text-[var(--color-300)] bg-[var(--negro-400)] w-100 h-10 shadow-[var(--shadow-gold-mini)] px-4 rounded-sm
          focus:border-[var(--color-600)] focus:outline-none focus:text-[var(--color-400)] focus:shadow-[var(--shadow-gold-soft)]
        "
        required={true}
        disabled={disabled}
      >
        <option value="" className="text-[var(--color-100)] bg-[var(--negro-700)]">
          Seleccione...
        </option>
        {options.map(option => (
          <option
            key={option.id}
            value={option.id}
            className="text-[var(--color-70)] bg-[var(--negro-700)]"
          >
            {option.displayName}
          </option>
        ))}
      </select>
    );
  }
);

SelectInput.displayName = 'SelectInput';

export default SelectInput;
