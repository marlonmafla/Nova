import { ReactNode } from 'react';

const InputContainer: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col gap-2 justify-end px-4 pt-2 pb-3 border-gradient border-y-1 bg-[var(--negro-500)]">
      {children}
    </div>
  );
};

export default InputContainer;
