const TitleSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <section className="row-start-1 flex items-center gap-2">{children}</section>;
};

export default TitleSection;
