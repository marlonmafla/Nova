// refunds
import { IDetailsCreditsForm } from '@/features/admin/credits/interfaces/forms/IDetailsCreditForm';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';

const DetailsCreditForm: React.FC<IDetailsCreditsForm> = ({
  creditsRef,
  showDetailsModal,
  actionOnClose,
}) => {
  // Renderizado del formulario de carteras
  return (
    <BaseForm
      title={creditsRef.codigo_cartera.current?.value || 'Detalles Cartera'}
      showModal={showDetailsModal}
      actionOnClose={actionOnClose}
    >
      <SearchBar
        placeholder="Codigo Cartera"
        type="text"
        ref={creditsRef.codigo_cartera}
        disabled={true}
      />
      <SearchBar
        placeholder="Fecha Emision"
        type="number"
        ref={creditsRef.fecha_emision}
        disabled={true}
      />
       <SearchBar
        placeholder="Saldo a Pagar"
        type="number"
        ref={creditsRef.saldo_pagar}
        disabled={true}
      />
        <SearchBar
        placeholder="Estado"
        type="text"
        ref={creditsRef.estado}
        disabled={true}
      />
      
    </BaseForm>
  );
};

export default DetailsCreditForm;
