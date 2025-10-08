// React
import { useEffect, useRef, useState } from 'react';
// Purchases
import { IAddPurchasesForm } from '@/features/admin/purchases/interfaces/forms/IAddPurchasesForm';
import { IAddPurchaseDTORef } from '@/features/admin/purchases/interfaces/refs/AddPurchase/IAddPurchaseDTORef';
import { IAddPurchasePTCListDTO } from '@/features/admin/purchases/interfaces/DTOs/AddPurchaseDTOs/IAddPurchasePTCListDTO';
import { IAddPurchasePTCListDTORef } from '@/features/admin/purchases/interfaces/refs/AddPurchase/IAddPurchasePTCListDTORef';
// Providers
import { providersStore } from '@/features/admin/providers/context/providersStore';
// Products
import { productsStore } from '@/features/admin/products/context/productsStore';
import { IProductsModel } from '@/features/admin/products/interfaces/IProductsModel';
// Sizes
import { sizesStore } from '@/features/admin/sizes/context/sizesStore';
// Colors
import { colorsStore } from '@/features/admin/colors/context/colorsStore';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import GeneralLabel from '@/shared/components/forms/Label';
import InputContainer from '@/shared/components/forms/InputContainer';
// import CardCarousel from '@/shared/components/carrousel/CardCarousel';
// import { availableProducts } from '@/shared/utils/productsList';
// import Card from '@/shared/components/cards/card';
// import { IProductFromCard } from '@/shared/interfaces/cards/IProductFromCard';
import AddButton from '@/shared/components/buttons/AddButton';
import { Option } from '@/shared/interfaces/selectInputs/IOption';
import SelectInput from '@/shared/components/selectInputs/SelectInput';
import ButtonContainer from '@/shared/components/forms/ButtonContainer';
import { IAddPurchaseDTO } from '../../interfaces/DTOs/AddPurchaseDTOs/IAddPurchaseDTO';

const AddPurchasesForm: React.FC<IAddPurchasesForm> = ({
  purchasesRef,
  purchasesProductsList,
  setPurchasesProductsList,
  showAddModal,
  action,
  actionOnClose,
}) => {
  // ========== USESTATE ========== //
  // Estado para las opciones del proveedor
  const [providersOptions, setProvidersOptions] = useState<Option[]>([]);
  // Estado para las opciones del producto
  const [productsOptions, setProductsOptions] = useState<Option[]>([]);
  // Estado para las opciones de las tallas
  const [sizesOptions, setSizesOptions] = useState<Option[]>([]);
  // Estado para las opciones de los colores
  const [colorsOptions, setColorsOptions] = useState<Option[]>([]);
  // Estado para las opciones de los PTC agregados
  const [ptcList, setPtcList] = useState<IAddPurchasePTCListDTO[]>([]);

  // ========== USEREF ========== //
  // Referencias para los campos de los pagos en el formulario
  const addPurchaseDTORef: IAddPurchaseDTORef = {
    codigo_producto: useRef<HTMLSelectElement | null>(null),
    precio_unitario: useRef<HTMLInputElement | null>(null),
    ptc_list: [],
  };

  const addPurchasePTCListDTORef: IAddPurchasePTCListDTORef = {
    codigo_talla: useRef<HTMLSelectElement | null>(null),
    codigo_color: useRef<HTMLSelectElement | null>(null),
    cantidad: useRef<HTMLInputElement | null>(null),
  };

  // ========== PROVIDERS CONTEXT ========== //
  // Atributos
  const providersList = providersStore(state => state.providersList);

  // Metodos
  const getProviders = providersStore(state => state.getProviders);

  // ========== PRODUCTS CONTEXT ========== //
  // Atributos
  const productsList = productsStore(state => state.productsList);

  // Metodos
  const getProducts = productsStore(state => state.getProducts);

  // ========== SIZES CONTEXT ========== //
  // Atributos
  const sizesList = sizesStore(state => state.sizesList);

  // Metodos
  const getSizes = sizesStore(state => state.getSizes);

  // ========== COLORS CONTEXT ========== //
  // Atributos
  const colorsList = colorsStore(state => state.colorsList);

  // Metodos
  const getColors = colorsStore(state => state.getColors);

  // ========== USEEFFECT ========== //
  // Efecto para llenar las opciones del select de proveedores
  useEffect(() => {
    if (providersList.length <= 0) return;

    const data = providersList
      .filter(element => element.estado)
      .map(element => ({
        id: String(element.id_proveedor),
        displayName: element.razon_social,
      }));

    setProvidersOptions(data);
  }, [providersList]);

  // Efecto para llenar las opciones del select de productos
  useEffect(() => {
    if (productsList.length <= 0) return;

    const data = productsList
      .filter(element => element.estado)
      .map(element => ({
        id: String(element.codigo_producto),
        displayName: element.nombre,
      }));

    setProductsOptions(data);
  }, [productsList]);

  // Efecto para llenar las opciones del select de las tallas
  useEffect(() => {
    if (sizesList.length <= 0) return;

    const data = sizesList.map(element => ({
      id: String(element.codigo_talla),
      displayName: element.medida,
    }));

    setSizesOptions(data);
  }, [sizesList]);

  // Efecto para llenar las opciones del select de los colores
  useEffect(() => {
    if (colorsList.length <= 0) return;

    const data = colorsList.map(element => ({
      id: String(element.codigo_color),
      displayName: element.nombre,
    }));

    setColorsOptions(data);
  }, [colorsList]);

  // Efecto para cargar inicialmente los proveedores, productos, tallas y colores
  useEffect(() => {
    getProviders();
    getProducts();
    getSizes();
    getColors();
  }, []);

  // ========== HANDLERS ========== //
  // Metodo para agregar un producto a la compra
  const handleAddProduct = () => {
    const product_code = addPurchaseDTORef.codigo_producto.current;
    const size_code = addPurchasePTCListDTORef.codigo_talla.current;
    const color_code = addPurchasePTCListDTORef.codigo_color.current;
    const quantity = addPurchasePTCListDTORef.cantidad.current;

    // Validamos que los campos esten llenos
    if (!product_code || !size_code || !color_code || !quantity) {
      return console.log('Campos requridos');
    }

    // Obtenemos el precio del producto o lo dejamos en 0
    const price = Number(addPurchaseDTORef.precio_unitario.current?.value || 0);

    // Validamos que el producto por el codigo
    const product = getProductByCode(Number(product_code.value));
    if (!product) {
      return console.log('No exite el prodcuto');
    }

    // Buscamos el producto en la lista de los productos agregados
    const existingProduct = purchasesProductsList.find(
      item => item.codigo_producto === Number(product_code.value)
    );

    // Si el producto existe unicamente agregamos a la PTC_List la nueva talla, color y cantidad de ese producto
    if (existingProduct) {
      existingProduct.ptc_list.push({
        codigo_talla: Number(size_code.value),
        codigo_color: Number(color_code.value),
        cantidad: Number(quantity.value),
      });
      setPurchasesProductsList([...purchasesProductsList]);
    } else {
      // Si no existe agregamos el nuevo producto con la talla, color y cantidad
      const addProductDTO: IAddPurchaseDTO = {
        codigo_producto: Number(product_code.value),
        precio_unitario: price,
        ptc_list: [
          {
            codigo_talla: Number(size_code.value),
            codigo_color: Number(color_code.value),
            cantidad: Number(quantity.value),
          },
        ],
      };
      setPurchasesProductsList([...purchasesProductsList, addProductDTO]);
    }

    // Reiniciamos la lista para agregar nuevos PTC
    setPtcList([]);
  };

  // ========== Metodos ========== //
  // Metodo llenar las referencias de productos y del precio
  const fillOutTheProductAndPriceRefs = () => {
    const product_code = addPurchaseDTORef.codigo_producto.current;
    const unit_price = addPurchaseDTORef.precio_unitario.current;
    // Si no esta el codigo del producto termina
    if (!product_code) return;

    // Busca el producto en la lista con el codigo
    const product = getProductByCode(Number(product_code.value));

    // Si no esta el producto coloca el precio unitario en vacio
    if (!product && unit_price) unit_price.value = '';
    // Si no esta ni el precio ni el producto termina
    if (!(unit_price && product)) return;

    unit_price.value = String(product.precio_unitario);
  };

  // ========== Metodos ========== //
  // Metodo para obtener un producto por su codigo
  const getProductByCode = (product_code: number) => {
    return productsList.find(element => element.codigo_producto == product_code) || null;
  };

  return (
    <>
      <BaseForm
        title="Agregar compra"
        showModal={showAddModal}
        icon="gravity-ui:circle-check"
        btnText="Agregar"
        action={action}
        actionOnClose={actionOnClose}
      >
        <InputContainer>
          <GeneralLabel text="Fecha de compra" required={true} />
          <SearchBar
            placeholder="Digite la fecha de compra"
            ref={purchasesRef.fecha_compra}
            type="date"
            required={true}
          />
        </InputContainer>

        {providersOptions && (
          <InputContainer>
            <GeneralLabel text="Proveedor" required={true} />
            <SelectInput
              ref={purchasesRef.id_proveedor}
              id="purchases-users-select"
              options={providersOptions}
            />
          </InputContainer>
        )}

        {productsOptions && (
          <InputContainer>
            <GeneralLabel text="Producto" required={true} />
            <SelectInput
              ref={addPurchaseDTORef.codigo_producto}
              id="purchases-users-select"
              options={productsOptions}
              action={fillOutTheProductAndPriceRefs}
            />
          </InputContainer>
        )}

        <InputContainer>
          <GeneralLabel text="Precio unitario" required={true} />
          <SearchBar
            placeholder="EJ: 120000"
            ref={addPurchaseDTORef.precio_unitario}
            type="number"
            required={true}
          />
        </InputContainer>

        {sizesOptions && (
          <InputContainer>
            <GeneralLabel text="Talla" required={true} />
            <SelectInput
              ref={addPurchasePTCListDTORef.codigo_talla}
              id="purchases-users-select"
              options={sizesOptions}
            />
          </InputContainer>
        )}

        {colorsOptions && (
          <InputContainer>
            <GeneralLabel text="Color" required={true} />
            <SelectInput
              ref={addPurchasePTCListDTORef.codigo_color}
              id="purchases-users-select"
              options={colorsOptions}
            />
          </InputContainer>
        )}

        <InputContainer>
          <GeneralLabel text="Cantidad" required={true} />
          <SearchBar
            placeholder="EJ: 60"
            ref={addPurchasePTCListDTORef.cantidad}
            type="number"
            required={true}
          />
        </InputContainer>

        <ButtonContainer>
          <AddButton
            text="Agregar producto"
            action={handleAddProduct}
            icon="gravity-ui:circle-plus"
          />
        </ButtonContainer>

        {purchasesProductsList.length > 0 && (
          <ButtonContainer>
            <AddButton text="Ver Productos Agregados" action={() => ''} icon="tabler:packages" />
          </ButtonContainer>
        )}
      </BaseForm>

      {/* <BaseForm
        title="Productos agregados a la compra"
        showModal={showAddedProductsModal}
        icon="tabler:packages"
        btnText="Cerrar"
        actionOnClose={() => setShowAddedProductsModal(false)}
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
            />
          ))}
        </CardCarousel>
      </BaseForm> */}
    </>
  );
};

export default AddPurchasesForm;
