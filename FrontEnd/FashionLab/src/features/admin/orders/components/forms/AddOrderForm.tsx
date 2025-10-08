// React
import React, { useState } from 'react';
// Refund
import { IAddOrderForm } from '@/features/admin/orders/interfaces/forms/IAddOrderForm';
// Shared
import BaseForm from '@/shared/components/forms/BaseForm';
import SelectInput from '@/shared/components/selectInputs/SelectInput';
import AddButton from '@/shared/components/buttons/AddButton';
import CardCarousel from '@/shared/components/carrousel/CardCarousel';
import Card from '@/shared/components/cards/card';
import GeneralLabel from '@/shared/components/forms/Label';
import InputContainer from '@/shared/components/forms/InputContainer';
import ProductsAddedTable from '@/shared/components/tables/ListProductsTable';
import { IAddedProduct } from '@/shared/interfaces/tables/IAddedProduct';
import { IProductFromCard } from '../../../../../shared/interfaces/cards/IProductFromCard';

const AddOrderForm: React.FC<IAddOrderForm> = ({
  showAddModal,
  ordersRef,
  action,
  actionOnClose,
}) => {
  const [productsInOrder, setProductsInOrder] = useState<IAddedProduct[]>([]);
  const [showAddedProductsModal, setShowAddedProductsModal] = useState(false);

  const availableProducts: IProductFromCard[] = [
    {
      id: 1,
      title: 'Camiseta adidas',
      price: 100000,
      quantity: 10,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
      category: 'Technology',
    },
    {
      id: 2,
      title: 'Zapatos Nike',
      price: 180000,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
      category: 'Fashion',
    },
    {
      id: 3,
      title: 'Reloj Inteligente',
      price: 220000,
      image: 'https://images.unsplash.com/photo-1503602642458-232111445657',
      category: 'Electronics',
    },
    {
      id: 4,
      title: 'Mochila urbana',
      price: 75000,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
      category: 'Accessories',
    },
  ];

  const handleAddProductToOrder = (productCard: IProductFromCard) => {
    const quantityToAdd = productCard.quantity ?? 1;
    const existingProductIndex = productsInOrder.findIndex(p => p.id === productCard.id.toString());

    if (existingProductIndex > -1) {
      setProductsInOrder(prevProducts => {
        const updatedProducts = [...prevProducts];
        const productToUpdate = { ...updatedProducts[existingProductIndex] };
        productToUpdate.quantity += quantityToAdd;
        productToUpdate.total = productToUpdate.price * productToUpdate.quantity;
        updatedProducts[existingProductIndex] = productToUpdate;
        return updatedProducts;
      });
    } else {
      const newProduct: IAddedProduct = {
        id: productCard.id.toString(),
        name: productCard.title,
        quantity: quantityToAdd,
        price: productCard.price,
        total: productCard.price * quantityToAdd,
      };
      setProductsInOrder(prevProducts => [...prevProducts, newProduct]);
    }
  };

  const toggleAddedProductsModal = () => {
    setShowAddedProductsModal(prev => !prev);
  };

  return (
    <>
      <BaseForm
        title="Agregar pedido"
        showModal={showAddModal}
        icon="gravity-ui:circle-check"
        btnText="Agregar"
        action={action}
        actionOnClose={actionOnClose}
      >
        <InputContainer>
          <GeneralLabel text="Cliente" required={true} />
          <SelectInput
            id="Select_id_cliente"
            ref={ordersRef.id_cliente}
            options={[
              { id: 'Jose', displayName: 'Jose' },
              { id: 'Jhoider', displayName: 'Jhoider' },
              { id: 'Toro', displayName: 'Toro' },
              { id: 'Jhojan', displayName: 'Jhojan' },
              { id: 'Simon', displayName: 'Simon' },
            ]}
          />
        </InputContainer>
        <InputContainer>
          <AddButton
            text={'Ver productos Agregados'}
            action={toggleAddedProductsModal}
            icon="tabler:packages"
          />
        </InputContainer>

        <CardCarousel>
          {availableProducts.map(card => (
            <Card
              key={card.id}
              product={card}
              action={productWithQty => handleAddProductToOrder(productWithQty)}
            />
          ))}
        </CardCarousel>
      </BaseForm>

      <BaseForm
        title="Productos agregados al pedido"
        showModal={showAddedProductsModal}
        icon="tabler:packages"
        btnText="Cerrar"
        actionOnClose={toggleAddedProductsModal}
        action={() => setShowAddedProductsModal(false)}
      >
        <ProductsAddedTable productsData={productsInOrder} />
      </BaseForm>
    </>
  );
};

export default AddOrderForm;
