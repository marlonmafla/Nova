const TableSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <article className="flex-grow overflow-x-auto">{children}</article>;
};

export default TableSection;
