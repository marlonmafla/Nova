// Iconify
import { Icon } from '@iconify/react/dist/iconify.js';
// Shared
import { IHeaderDivision } from '@/shared/interfaces/tables/IHeaderDivision';

const HeaderDivision: React.FC<IHeaderDivision> = ({ text }) => {
  return (
    <div className="flex items-center gap-1 text-gradient uppercase text-xs cursor-pointer">
      {text}
      <Icon icon="gravity-ui:carets-expand-vertical" width="16" height="16" />
    </div>
  );
};

export default HeaderDivision;
