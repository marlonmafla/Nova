const SecondaryTitleSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <section className="row-start-1 col-start-2 flex items-center justify-end">{children}</section>
  );
};

export default SecondaryTitleSection;
