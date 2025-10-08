import React, { useState } from 'react';
import { IAddSaleForm } from '@/features/admin/sales/interfaces/forms/IAddSaleForm';
import BaseForm from '@/shared/components/forms/BaseForm';
import SelectInput from '@/shared/components/selectInputs/SelectInput';
import { Option } from '../../../../../shared/interfaces/selectInputs/ISelectOptions';
import AddButton from '@/shared/components/buttons/AddButton';
import CardCarousel from '@/shared/components/carrousel/CardCarousel';
import Card from '../../../../../shared/components/cards/card';
import GeneralLabel from '@/shared/components/forms/Label';
import InputContainer from '@/shared/components/forms/InputContainer';
import { IProductFromCard } from '@/shared/interfaces/cards/IProductFromCard';
import ButtonContainer from '@/shared/components/forms/ButtonContainer';
import { useLocalProducts } from '@/hooks/useLocalProducts';
import { productsService } from '@/services/api/productsService';
import { useEffect } from 'react';

const sizeOptions: Option[] = [
  { id: 'S', displayName: 'S' },
  { id: 'M', displayName: 'M' },
  { id: 'L', displayName: 'L' },
];

const colorOptions: Option[] = [
  { id: 'rojo', displayName: 'Rojo' },
  { id: 'azul', displayName: 'Azul' },
  { id: 'negro', displayName: 'Negro' },
];

const colorMap: Record<string, string> = {
  red: 'rojo',
  blue: 'azul',
  black: 'negro',
};

const colorBG: Record<string, string> = {
  rojo: 'red',
  azul: 'blue',
  negro: 'negro',
};

const AddSaleForm: React.FC<IAddSaleForm> = ({ salesRef, showAddModal, action, actionOnClose }) => {
  // Manejo de estados para los productos disponibles
  const [productsInOrder, setProductsInOrder] = useState<IProductFromCard[]>([]);
  // Manejo de estados para la modal de productos agregados
  const [showAddedProductsModal, setShowAddedProductsModal] = useState(false);
  // Manejo de estado para el filtro de tallas
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<string>('');
  // Manejo de estado para el filtro de colores
  const [selectedColorFilter, setSelectedColorFilter] = useState<string>('');
  // Productos disponibles: intentar backend primero y caer a locales si falla
  const { data: localProducts = [] } = useLocalProducts();
  const [availableProducts, setAvailableProducts] = useState<IProductFromCard[]>([]);

  useEffect(() => {
    let mounted = true;
    const loadProducts = async () => {
      try {
        const backend = await productsService.getAllProducts();
        const mappedBackend: IProductFromCard[] = backend.map((p: any, idx: number) => ({
          id: idx + 1,
          title: p.nombre,
          price: p.precio_unitario,
          stock: p.stock ?? 0,
          image: p.imagen_principal || p.imagen_url || (p.imagenes?.[0] ?? ''),
          category: p.categoria || 'General',
        }));
        if (mounted && mappedBackend.length > 0) {
          setAvailableProducts(mappedBackend);
          return;
        }
      } catch (error) {
        // Si falla el backend, se usará el fallback local
      }
      const mappedLocal: IProductFromCard[] = localProducts.map((p: any, idx: number) => ({
        id: idx + 1,
        title: p.nombre,
        price: p.precio_unitario,
        stock: p.stock ?? 0,
        image: p.imagen_principal || p.imagen_url || (p.imagenes?.[0] ?? ''),
        category: p.categoria || 'General',
      }));
      if (mounted) setAvailableProducts(mappedLocal);
    };
    loadProducts();
    return () => { mounted = false; };
  }, [localProducts]);
  // Funcion para agregar productos y que salgan en "Productos Agregados"
  const handleAddProductToSale = (productCard: IProductFromCard) => {
    const quantityToAdd = productCard.quantity ?? 1;
    const size = productCard.size ?? 'M';

    const englishColor = productCard.color ?? 'red';
    const translatedColor = colorMap[englishColor.toLowerCase()] ?? englishColor;

    const existingProductIndex = productsInOrder.findIndex(
      p => p.id === productCard.id && p.size === size && p.color === translatedColor
    );

    if (existingProductIndex > -1) {
      setProductsInOrder(prevProducts => {
        const updated = [...prevProducts];
        const productToUpdate = { ...updated[existingProductIndex] };
        productToUpdate.quantity = (productToUpdate.quantity ?? 0) + quantityToAdd;
        updated[existingProductIndex] = productToUpdate;
        return updated;
      });
    } else {
      setProductsInOrder(prev => [
        ...prev,
        { ...productCard, size, color: translatedColor, quantity: quantityToAdd },
      ]);
    }
  };
  // Funcion que resetea los filtros si la modal se cierra
  const toggleAddedProductsModal = () => {
    setShowAddedProductsModal(prev => {
      if (prev) {
        setSelectedSizeFilter('');
        setSelectedColorFilter('');
      }
      return !prev;
    });
  };

  const filteredProducts = productsInOrder.filter(product => {
    const sizeMatch = selectedSizeFilter ? product.size === selectedSizeFilter : true;
    const colorMatch = selectedColorFilter ? product.color === selectedColorFilter : true;
    return sizeMatch && colorMatch;
  });

  const handleRemoveProductFromSale = (prod: IProductFromCard) => {
    setProductsInOrder(prev => prev.filter(p => (
      p.id !== prod.id || p.size !== prod.size || p.color !== prod.color
    ) === true ? true : false));
  };

  return (
    <>
      <BaseForm
        title="Agregar venta"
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
            ref={salesRef.id_cliente}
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
          <GeneralLabel text="Tipo de venta" required={true} />
          <SelectInput
            id="Select_tipo_venta"
            ref={salesRef.tipo_venta}
            options={[
              { id: 'Directa', displayName: 'Directa' },
              { id: 'A_Credito', displayName: 'A crédito' },
            ]}
          />
        </InputContainer>

        <ButtonContainer>
          <AddButton
            text="Ver Productos Agregados"
            action={toggleAddedProductsModal}
            icon="tabler:packages"
          />
        </ButtonContainer>

        <CardCarousel>
          {availableProducts.map(card => (
            <Card key={card.id} product={card} action={handleAddProductToSale} mode="add" />
          ))}
        </CardCarousel>

        {/* Lista inline de productos ya agregados a la venta */}
        {productsInOrder.length > 0 && (
          <>
            <GeneralLabel text="Productos agregados a la venta" />
            <CardCarousel>
              {productsInOrder.map(product => (
                <Card
                  key={`${product.id}-${product.size}-${product.color}`}
                  product={product}
                  mode="summary"
                  onRemove={handleRemoveProductFromSale}
                />
              ))}
            </CardCarousel>
          </>
        )}
      </BaseForm>

      <BaseForm
        title="Productos Agregados al Pedido"
        showModal={showAddedProductsModal}
        icon="tabler:packages"
        btnText="Cerrar"
        actionOnClose={toggleAddedProductsModal}
        action={() => setShowAddedProductsModal(false)}
      >
        <InputContainer>
          <GeneralLabel text="Filtrar por talla" />
          <select
            id="size-filter"
            className="form-select"
            onChange={e => setSelectedSizeFilter(e.target.value)}
          >
            <option value="">Todas</option>
            {sizeOptions.map(option => (
              <option key={option.id} value={option.id}>
                {option.displayName}
              </option>
            ))}
          </select>
        </InputContainer>

        <InputContainer>
          <GeneralLabel text="Filtrar por color" />
          <div className="flex items-center gap-2">
            <select
              id="color-filter"
              className="form-select"
              onChange={e => setSelectedColorFilter(e.target.value)}
            >
              <option value="">Todos</option>
              {colorOptions.map(option => (
                <option key={option.id} value={option.id}>
                  {option.displayName}
                </option>
              ))}
            </select>
            {selectedColorFilter && (
              <span
                className="w-5 h-5 rounded-full border border-white"
                style={{ backgroundColor: colorBG[selectedColorFilter] || 'transparent' }}
              ></span>
            )}
          </div>
        </InputContainer>

        <CardCarousel>
          {filteredProducts.map(product => (
            <Card
              key={`${product.id}-${product.size}-${product.color}`}
              product={product}
              mode="summary"
              onRemove={handleRemoveProductFromSale}
            />
          ))}
        </CardCarousel>
      </BaseForm>
    </>
  );
};

export default AddSaleForm;
