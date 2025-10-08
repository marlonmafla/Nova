const PaginationSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <article className="flex justify-center items-center flex-1 border-b border-gradient min-h-[70px] max-h-[80px]">
      {children}
    </article>
  );
};

export default PaginationSection;
