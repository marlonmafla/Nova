const DinamicContentSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <section className="row-start-3 col-span-2 flex flex-col bg-[var(--negro-500)] rounded">
      {children}
    </section>
  );
};

export default DinamicContentSection;
