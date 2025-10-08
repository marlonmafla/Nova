const GraphicsContentSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <section className="row-start-2 row-span-2 col-start-1 col-span-2 flex-grow p-6">
      {children}
    </section>
  );
};

export default GraphicsContentSection;
