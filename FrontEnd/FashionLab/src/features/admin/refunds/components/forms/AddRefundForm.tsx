// React
import React, { useRef, useState } from 'react';
// Refund
import { IAddRefundsForm } from '@/features/admin/refunds/interfaces/forms/IAddRefundForm';
// Shared
import BaseForm from '@/shared/components/forms/BaseForm';
import SelectInput from '@/shared/components/selectInputs/SelectInput';
import { Option } from '../../../../../shared/interfaces/selectInputs/ISelectOptions';
import AddButton from '@/shared/components/buttons/AddButton';
import CardCarousel from '@/shared/components/carrousel/CardCarousel';
import Card from '@/shared/components/cards/card';
import GeneralLabel from '@/shared/components/forms/Label';
import InputContainer from '@/shared/components/forms/InputContainer';
import ProductsAddedTable from '@/shared/components/tables/ListProductsTable';
import { IAddedProduct } from '@/shared/interfaces/tables/IAddedProduct';
import { IProductFromCard } from '../../../../../shared/interfaces/cards/IProductFromCard';

const options: Option[] = [
  { id: '1', displayName: '12345' },
  { id: '2', displayName: '12345' },
  { id: '3', displayName: '12345' },
  { id: '4', displayName: '12345' },
  { id: '5', displayName: '12345' },
];

const AddRefundForm: React.FC<IAddRefundsForm> = ({
  showAddModal,
  refundsRef,
  action,
  actionOnClose,
}) => {
  const selectRef = useRef<HTMLSelectElement>(null);
  const act = () => {
    if (selectRef.current) {
      console.log('Valor seleccionado:', selectRef.current.value);
    }
  };

  const [productsInOrder, setProductsInOrder] = useState<IAddedProduct[]>([]);
  const [showAddedProductsModal, setShowAddedProductsModal] = useState(false);

  const availableProducts: IProductFromCard[] = [
    {
      id: 1,
      title: 'Camiseta Adidas',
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
      title: 'Reloj inteligente',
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
        title="Agregar devolución"
        showModal={showAddModal}
        icon="gravity-ui:circle-check"
        btnText="Agregar"
        action={action}
        actionOnClose={actionOnClose}
      >
        <InputContainer>
          <GeneralLabel text="Código venta" required={true} />
          <SelectInput
            ref={refundsRef.codigo_venta}
            id="purchases-users-select"
            options={options}
            action={() => console.log(refundsRef.codigo_venta)}
          />
        </InputContainer>
        <InputContainer>
          <AddButton
            text={'Ver productos agregados'}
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
        title="Productos agregados a la devolución"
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

export default AddRefundForm;
