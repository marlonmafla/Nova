// refunds
import { IDetailsRefundForm } from '@/features/admin/refunds/interfaces/forms/IDetailsRefundForm';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import { IProductFromCard } from '@/shared/interfaces/cards/IProductFromCard';
import CardCarousel from '@/shared/components/carrousel/CardCarousel';
import Card from '@/shared/components/cards/card';

const DetailsRefundsForm: React.FC<IDetailsRefundForm> = ({
  refundsRef,
  showDetailsModal,
  actionOnClose,
}) => {

  const availableProducts: IProductFromCard[] = [
    {
      id: 1,
      title: 'Camiseta Adidas',
      price: 100000,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
      category: 'Technology',
      size: 'L',
      color: 'Rojo',
    },
    {
      id: 2,
      title: 'Zapatos Nike',
      price: 180000,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
      category: 'Fashion',
      size: 'S',
      color: 'Azul',
    },
    {
      id: 3,
      title: 'Reloj inteligente',
      price: 220000,
      image: 'https://images.unsplash.com/photo-1503602642458-232111445657',
      category: 'Electronics',
      size: 'S',
      color: 'Negro',
    },
    {
      id: 4,
      title: 'Mochila urbana',
      price: 75000,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
      category: 'Accessories',
      size: 'M',
      color: 'Rojo',
    },
  ];

  return (
    <BaseForm
      title={refundsRef.codigo_devolucion.current?.value || 'Detalles Devolución'}
      showModal={showDetailsModal}
      actionOnClose={actionOnClose}
    >
      <SearchBar
        placeholder="Código venta"
        type="text"
        ref={refundsRef.codigo_venta_details}
        disabled={true}
      />
      <SearchBar
        placeholder="Fecha devolución"
        type="number"
        ref={refundsRef.fecha_devolucion}
        disabled={true}
      />
      <SearchBar
        placeholder="Total"
        type="number"
        ref={refundsRef.total}
        disabled={true}
      />
      <SearchBar
        placeholder="Estado"
        type="text"
        ref={refundsRef.estado}
        disabled={true}
      />
      <CardCarousel>
        {availableProducts.map(product => (
          <Card
            key={`${product.id}-${product.size}-${product.color}`}
            product={product}
            mode="summary"
          />
        ))}
      </CardCarousel>
    </BaseForm>
  );
};

export default DetailsRefundsForm;
