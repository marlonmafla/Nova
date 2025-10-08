import { ReactNode } from 'react';

const ButtonContainer: React.FC<{ children: ReactNode }> = ({ children }) => {
  return <div className="flex flex-col gap-2 justify-center px-4 min-w-108">{children}</div>;
};

export default ButtonContainer;
