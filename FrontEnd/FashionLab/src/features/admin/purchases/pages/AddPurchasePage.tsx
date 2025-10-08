import FormContentSection from '@/shared/components/bases/FormContentSection';
import SecondaryDynamicSection from '@/shared/components/bases/SecondaryDynamicSection';
import SecondaryTitleSection from '@/shared/components/bases/SecondaryTitleSection';
import TitleSection from '@/shared/components/bases/TitleSection';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import SearchBar from '@/shared/components/inputs/SearchBar';
import { IPurchasesProductsListDTO } from '../interfaces/DTOs/AddPurchaseDTOs/IPurchasesProductsListDTO';
import { useEffect, useRef, useState } from 'react';
import { ISelectOptions } from '@/shared/interfaces/selectInputs/ISelectOptions';
import { IAddPurchasePTCListDTORef } from '../interfaces/refs/AddPurchase/IAddPurchasePTCListDTORef';
import { IAddPurchasePTCListDTO } from '../interfaces/DTOs/AddPurchaseDTOs/IAddPurchasePTCListDTO';
import { purchasesStore } from '../context/purchasesStore';
import { providersStore } from '../../providers/context/providersStore';
import { productsStore } from '../../products/context/productsStore';
import { sizesStore } from '../../sizes/context/sizesStore';
import { colorsStore } from '../../colors/context/colorsStore';
import { usePurchasesRef } from '../hooks/usePurchasesRef';
import { IAddPurchaseDTORef } from '../interfaces/refs/AddPurchase/IAddPurchaseDTORef';
import { validatePurchasesData } from '../utils/validatePurchasesData';
import { getValuesFromPurchasesRef } from '../utils/getValuesFromPurchasesRef';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { addAlert } from '@/shared/sweet/AddAlert';
import SelectInput from '@/shared/components/selectInputs/SelectInput';
import ButtonContainer from '@/shared/components/forms/ButtonContainer';
import AddButton from '@/shared/components/buttons/AddButton';
import BaseFormDynamicContent from '@/shared/components/bases/BaseFormDynamicContent';
import SecondaryFormContentSection from '@/shared/components/bases/SecondaryFormContentSection';
import { useNavigate } from 'react-router-dom';

const AddPurchasePage = () => {
  // ========== USESTATE ========== //
  // Estado para manejar la lista de productos agregados
  const [purchasesProductsList, setPurchasesProductsList] = useState<
    Array<IPurchasesProductsListDTO>
  >([]);

  // Estado para las opciones del proveedor
  const [providersOptions, setProvidersOptions] = useState<ISelectOptions[]>([]);
  // Estado para las opciones del producto
  const [productsOptions, setProductsOptions] = useState<ISelectOptions[]>([]);
  // Estado para las opciones de las tallas
  const [sizesOptions, setSizesOptions] = useState<ISelectOptions[]>([]);
  // Estado para las opciones de los colores
  const [colorsOptions, setColorsOptions] = useState<ISelectOptions[]>([]);
  // Estado para las opciones de los PTC agregados
  const [ptcList, setPtcList] = useState<IAddPurchasePTCListDTO[]>([]);

  // ========== HOOKS ========== //
  // Referencia para la busqueda de la tabla
  const navigate = useNavigate();

  // ========== USEREF ========== //
  // Referencia para la lista de ptc
  const addPurchasePTCListDTORef: IAddPurchasePTCListDTORef = {
    codigo_talla: useRef<HTMLSelectElement | null>(null),
    codigo_color: useRef<HTMLSelectElement | null>(null),
    cantidad: useRef<HTMLInputElement | null>(null),
  };

  // ========== CONTEXT ========== //
  // Atributos
  const errorMessagePurchases = purchasesStore(state => state.errorMessagePurchases);
  // Metodos
  const addPurchase = purchasesStore(state => state.addPurchase);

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

  // ========== HOOKS ========== //
  // Hook para manejar las referencias de los proveedores
  const purchasesRef = usePurchasesRef();

  // ========== USEREF ========== //
  // Referencias para los campos de los pagos en el formulario
  const addPurchaseDTORef: IAddPurchaseDTORef = {
    codigo_producto: useRef<HTMLSelectElement | null>(null),
    precio_unitario: useRef<HTMLInputElement | null>(null),
    ptc_list: [],
  };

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
      const addProductDTO: IPurchasesProductsListDTO = {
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

    // Reiniciamos la lista para agregar nuevos PTC y colocamos la cantidad en cero
    setPtcList([]);
    if (addPurchasePTCListDTORef.cantidad.current)
      addPurchasePTCListDTORef.cantidad.current.value = '';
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

  // Metodo para controlador los datos del formulario de agregar
  const handleAddPurchase = async () => {
    if (!validatePurchasesData(purchasesRef, purchasesProductsList)) return;
    const purchaseDTO = getValuesFromPurchasesRef(purchasesRef, purchasesProductsList);

    await addPurchase(purchaseDTO);

    errorMessagePurchases &&
      errorAlert('Error agregando la compra', errorMessagePurchases, () => '');
    addAlert('¡Agregada correctamente!', 'Se ha agregado la compra correctamente', () =>
      navigate('/purchases')
    );
  };

  return (
    <>
      {/* Seccion para el titulo */}
      <TitleSection>
        <h2 className="text-gradient">Agregando compras</h2>
      </TitleSection>
      <SecondaryTitleSection>
        <span>Regresar</span>
      </SecondaryTitleSection>

      {/* Seccion para el contenido dinamico de la pagina */}
      <SecondaryDynamicSection>
        {/* Seccion con el formulario para agregar */}
        <FormContentSection>
          {/* Seccion con los estilos y la estructura que se mostraran los inputs */}
          <BaseFormDynamicContent>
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
          </BaseFormDynamicContent>

          {/* Seccion con los estilos y la estructura que se mostraran los inputs */}
          <hr />
          <BaseFormDynamicContent vertical={true}>
            <span>
              <b>Total:</b> <span className="text-white">$123.123</span>
            </span>
            <ButtonContainer>
              <AddButton
                text="Registrar compra"
                action={handleAddPurchase}
                icon="gravity-ui:circle-plus"
              />
            </ButtonContainer>
          </BaseFormDynamicContent>
        </FormContentSection>

        <SecondaryFormContentSection>
          <span>Productos agregados</span>
        </SecondaryFormContentSection>
      </SecondaryDynamicSection>
    </>
  );
};

export default AddPurchasePage;
