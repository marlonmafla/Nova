// React
import React, { useMemo } from 'react';

interface ColorSwatchPickerProps {
  value: string;
  onChange: (hex: string) => void;
}

// Paleta de colores sugeridos
const PALETTE = [
  '#6C5DD3', '#FF6B6B', '#1ABC9C', '#3498DB', '#F1C40F',
  '#9B59B6', '#E67E22', '#2ECC71', '#E84393', '#34495E',
  '#ED4C67', '#00B894', '#0984E3', '#FDCB6E', '#2D3436',
];

const ColorSwatchPicker: React.FC<ColorSwatchPickerProps> = ({ value, onChange }) => {
  const current = useMemo(() => (value?.startsWith('#') ? value : '#6C5DD3'), [value]);

  const handleRandom = () => {
    const hex = `#${Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .padStart(6, '0')}`.toUpperCase();
    onChange(hex);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Vista previa */}
      <div className="flex items-center gap-4">
        <div
          aria-label="Vista previa del color"
          className="w-20 h-20 rounded-full shadow-[var(--shadow-gold-soft)] border border-[var(--negro-100)]"
          style={{ backgroundColor: current }}
        />

        <input
          type="color"
          value={current}
          onChange={e => onChange(e.target.value.toUpperCase())}
          className="w-20 h-10 p-0 bg-transparent cursor-pointer"
        />

        <button
          type="button"
          onClick={handleRandom}
          className="px-3 py-2 rounded-sm bg-[var(--color-600)] text-white shadow-[var(--shadow-gold-mini)] hover:shadow-[var(--shadow-gold-soft)]"
        >
          Aleatorio
        </button>
      </div>

      {/* Swatches */}
      <div className="grid grid-cols-8 gap-2">
        {PALETTE.map(hex => (
          <button
            key={hex}
            type="button"
            title={hex}
            onClick={() => onChange(hex)}
            className={`w-8 h-8 rounded-sm border ${hex === current ? 'ring-2 ring-[var(--color-600)]' : 'border-[var(--negro-100)]'}`}
            style={{ backgroundColor: hex }}
          />
        ))}
      </div>
    </div>
  );
};

export default ColorSwatchPicker;