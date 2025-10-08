// React
import React from 'react';
// Orders
import { IDetailsOrderForm } from '@/features/admin/orders/interfaces/forms/IDetailsOrderForm';

// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import CardCarousel from '@/shared/components/carrousel/CardCarousel';
import Card from '../../../../../shared/components/cards/card';
import { IProductFromCard } from '@/shared/interfaces/cards/IProductFromCard';

const DetailsOrderForm: React.FC<IDetailsOrderForm> = ({
  ordersRef,
  showDetailsModal,
  actionOnClose,
}) => {
  const availableProducts: IProductFromCard[] = [
    {
      id: 1,
      title: 'Camiseta adidas',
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
      title: 'Reloj Inteligente',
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
    <BaseForm title={'Detalles Pedido'} showModal={showDetailsModal} actionOnClose={actionOnClose}>
      <InputContainer>
        <GeneralLabel text="Codigo Venta" />
        <SearchBar
          placeholder="Codigo Venta"
          type="number"
          ref={ordersRef.codigo_venta}
          disabled={true}
        />
      </InputContainer>
      <InputContainer>
        <GeneralLabel text="Cliente" />
        <SearchBar placeholder="Cliente" type="text" ref={ordersRef.id_cliente} disabled={true} />
      </InputContainer>
      <InputContainer>
        <GeneralLabel text="Fecha Venta" />
        <SearchBar
          placeholder="Fecha Venta"
          type="text"
          ref={ordersRef.fecha_venta}
          disabled={true}
        />
      </InputContainer>
      <InputContainer>
        <GeneralLabel text="Total" />
        <SearchBar placeholder="Total" type="number" ref={ordersRef.total} disabled={true} />
      </InputContainer>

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

export default DetailsOrderForm;
