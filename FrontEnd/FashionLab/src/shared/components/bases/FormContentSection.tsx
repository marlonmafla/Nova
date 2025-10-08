const FormContentSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="h-full w-full flex flex-col justify-between">{children}</div>;
};

export default FormContentSection;
