const GraphicsNavSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <section className="col-start-2 flex items-center justify-center space-x-2">{children}</section>
  );
};

export default GraphicsNavSection;
