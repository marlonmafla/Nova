const SecondaryDynamicSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <section className="row-start-2 row-span-2 col-span-2 flex flex-row gap-6">{children}</section>
  );
};

export default SecondaryDynamicSection;
