// React
import { useEffect, useState } from 'react';
// Products
import { IModifyProductsForm } from '@/features/admin/products/interfaces/forms/IModifyProductsForm';
import { productsStore } from '@/features/admin/products/context/productsStore';
import { useProductsRef } from '@/features/admin/products/hooks/useProductsRef';
import { fillOutTheProductsRef } from '@/features/admin/products/utils/fillOutTheProductsRef';
import { validateProductsData } from '@/features/admin/products/utils/validateProductsData';
import { getValuesFromProductsRef } from '@/features/admin/products/utils/getValuesFromProductsRef';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import SelectInput from '@/shared/components/selectInputs/SelectInput';
import { ISelectOptions } from '@/shared/interfaces/selectInputs/ISelectOptions';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import { addAlert } from '@/shared/sweet/AddAlert';

const ModifyProductForm: React.FC<IModifyProductsForm> = ({
  codigo_productos,
  showModifyModal,
  actionOnClose,
}) => {
  // ========== USESTATE ========== //
  // Estado para saber si es una persona natural o juridica
  const [isNaturalPerson, setIsNaturalPerson] = useState<Boolean>(false);

  // ========== HOOKS ========== //
  // Hook para manejar las referencias de los productos
  const productsRef = useProductsRef();

  // Opciones de selects
  const tipoVentaOptions: ISelectOptions[] = [
    { id: 'detalle', displayName: 'Detalle' },
    { id: 'mayorista', displayName: 'Mayorista' },
  ];
  const estadoOptions: ISelectOptions[] = [
    { id: 'activo', displayName: 'Activo' },
    { id: 'inactivo', displayName: 'Inactivo' },
  ];

  // ========== CONTEXT ========== //
  // Atributos
  const product = productsStore(state => state.product);
  const errorMessageProducts = productsStore(state => state.errorMessageProducts);
  // Metodos
  const getProductById = productsStore(state => state.getProductById);
  const modifyProduct = productsStore(state => state.modifyProduct);

  // ========== USEEFFECT ========== //
  // Efecto para obtener el producto
  useEffect(() => {
    if (showModifyModal) {
      getProductById(codigo_productos);
    }
  }, [showModifyModal]);

  // Efecto para cambiar el tipo de documento si es persona natural o juridica
  useEffect(() => {
    if (isNaturalPerson && productsRef.codigo_productos.current)
      productsRef.codigo_productos.current.value = 'NIT';
  }, [isNaturalPerson]);

  // Efecto para llenar los campos del formulario al modificar un producto
  useEffect(() => {
    if (product) {
      fillOutTheProductsRef(product, productsRef);
      setIsNaturalPerson(product.codigo_productos === 'NATURAL' ? true : false);
      // Recalcular total al cargar datos
      const p = Number(productsRef.precio_unitario.current?.value || 0);
      const m = Number(productsRef.margen_detail.current?.value || 0);
      const t = p + (p * m) / 100;
      if (productsRef.total.current) productsRef.total.current.value = String(t);
    }
  }, [product]);

  // ========== HANDLERS ========== //
  // Metodo para modificar el producto
  const handleModifyProduct = async () => {
    if (!validateProductsData(productsRef)) return;

    const productDTO = getValuesFromProductsRef(productsRef);
    await modifyProduct(codigo_productos, productDTO);

    errorMessageProducts &&
      errorAlert('Error agregando el producto', errorMessageProducts, () => '');

    addAlert(
      '¡Agregado correctamente!',
      'Se ha agregado el producto correctamente',
      actionOnClose
    );
  };

  // Renderizado del formulario de productos
  return (
    <>
      {product && (
        <BaseForm
          title="Modificar producto"
          showModal={showModifyModal}
          icon="gravity-ui:circle-check"
          btnText="Modificar"
          action={handleModifyProduct}
          actionOnClose={actionOnClose}
        >
          <InputContainer>
            <GeneralLabel text="codigo_productos" required={true} />
            <SearchBar
              placeholder="EJ: 123456789"
              type="number"
              ref={productsRef.codigo_productos}
              required={true}
            />
          </InputContainer>
          
          <InputContainer>
            <GeneralLabel text="nombre" required={true} />
            <SearchBar
              placeholder="EJ: Supreme Logistics SAS"
              type="text"
              ref={productsRef.nombre}
              required={true}
            />
          </InputContainer>
          
          <InputContainer>
            <GeneralLabel text="refencia" required={true} />
            <SearchBar
              placeholder="EJ: Supreme Logistics SAS"
              type="text"
              ref={productsRef.referencia}
              required={true}
            />
          </InputContainer>
          
          <InputContainer>
            <GeneralLabel text="precio_unitario" required={true} />
            <SearchBar
              placeholder="EJ: Supreme Logistics SAS" 
              type="number"
              ref={productsRef.precio_unitario}
              action={() => {
                const p = Number(productsRef.precio_unitario.current?.value || 0);
                const m = Number(productsRef.margen_detail.current?.value || 0);
                const t = p + (p * m) / 100;
                if (productsRef.total.current) productsRef.total.current.value = String(t);
              }}
              required={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="stock" required={true} />
            <SearchBar
              placeholder="EJ: 100"
              type="number"
              ref={productsRef.stock}
              required={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="margen_detail (%)" required={true} />
            <SearchBar
              placeholder="EJ: 15"
              type="number"
              ref={productsRef.margen_detail}
              action={() => {
                const p = Number(productsRef.precio_unitario.current?.value || 0);
                const m = Number(productsRef.margen_detail.current?.value || 0);
                const t = p + (p * m) / 100;
                if (productsRef.total.current) productsRef.total.current.value = String(t);
              }}
              required={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="margen_mayorista (%)" required={true} />
            <SearchBar
              placeholder="EJ: 10"
              type="number"
              ref={productsRef.margen_mayorista}
              required={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="tipo_venta" required={false} />
            <SelectInput
              id="tipo_venta"
              action={() => void 0}
              ref={productsRef.tipo_venta}
              options={tipoVentaOptions}
              disabled={false}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="estado" required={true} />
            <SelectInput
              id="estado"
              action={() => void 0}
              // productsRef.estado es HTMLInputElement, casteo para Select
              ref={productsRef.estado as unknown as React.RefObject<HTMLSelectElement>}
              options={estadoOptions}
              disabled={false}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="codigo_marca" required={true} />
            <SearchBar
              placeholder="EJ: 1"
              type="number"
              ref={productsRef.codigo_marca}
              required={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="codigo_categoria" required={true} />
            <SearchBar
              placeholder="EJ: 2"
              type="number"
              ref={productsRef.codigo_categoria}
              required={true}
            />
          </InputContainer>
          
          <InputContainer>
            <GeneralLabel text="total" required={true} />
            <SearchBar
              placeholder="EJ: Supreme Logistics SAS"
              type="number"
              ref={productsRef.total}
              disabled={true}
              required={true}
            />
          </InputContainer>


        </BaseForm>
      )}
    </>
  );
};

export default ModifyProductForm;
