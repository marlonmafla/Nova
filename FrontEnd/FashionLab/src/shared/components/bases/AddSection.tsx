const AddSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <section className="row-start-2 col-span-1 self-center justify-self-end">{children}</section>
  );
};

export default AddSection;
