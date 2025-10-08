import React from 'react';
import { Icon } from '@iconify/react/dist/iconify.js';

interface FileInputProps {
  placeholder?: string;
  accept?: string;
  value?: string;
  ref?: React.RefObject<HTMLInputElement>;
  action?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  disabled?: boolean;
}

const FileInput: React.FC<FileInputProps> = ({
  placeholder,
  accept,
  value,
  ref,
  action,
  required,
  disabled,
}) => {
  return (
    <label
      htmlFor="file-upload"
      className={`
        flex items-center justify-between
        border border-[var(--negro-100)] text-[var(--color-300)] ${disabled ? 'bg-[var(--negro-300)] cursor-not-allowed' : 'bg-[var(--negro-400)] cursor-pointer'} w-full h-10 shadow-[var(--shadow-gold-mini)] px-4 rounded-sm
        focus-within:border-[var(--color-600)] focus-within:outline-none focus-within:shadow-[var(--shadow-gold-soft)] gap-5
        `}
    >
      <span className="flex items-center gap-2">
        <Icon icon="gravity-ui:arrow-shape-up-from-line" width="20" height="20" />
        <span className="text-sm truncate">{value || placeholder}</span>
      </span>
      <input
        id="file-upload"
        type="file"
        accept={accept}
        ref={ref}
        onChange={action}
        required={required}
        disabled={disabled}
        hidden
      />
    </label>
  );
};

export default FileInput;
