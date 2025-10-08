const BaseFormDynamicContent: React.FC<{ children: React.ReactNode; vertical?: boolean }> = ({
  children,
  vertical,
}) => {
  return (
    <section
      className={`flex gap-4 justify-center min-w-230 ${vertical ? 'flex-col items-end justify-end overflow-y-auto max-h-[80dvh] py-4' : 'flex-col space-y-4'}`}
    >
      {children}
    </section>
  );
};

export default BaseFormDynamicContent;
