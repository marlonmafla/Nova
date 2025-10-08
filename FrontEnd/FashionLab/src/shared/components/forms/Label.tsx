const GeneralLabel: React.FC<{ text: string; required?: boolean }> = ({ text, required }) => {
  return (
    <label className="px-1 text-[var(--color-50)] opacity-75 text-[13px] font-medium flex items-center gap-1">
      {text}
      {required && (
        <span className="text-[var(--rojo-error)] text-lg h-3 w-3 flex items-center">*</span>
      )}
    </label>
  );
};

export default GeneralLabel;
