const FloatingCounter: React.FC<{ counter?: number }> = ({ counter }) => {
  return (
    <div className="relative flex items-center justify-center">
      <span className="absolute top-[-10] left-1/2 rounded-lg w-8 h-4 flex items-center justify-center font-bold text-[14px] text-[var(--estado-por_recoger-txt)] bg-[var(--estado-por_recoger-bg)]">
        {counter}
      </span>
    </div>
  );
};

export default FloatingCounter;
