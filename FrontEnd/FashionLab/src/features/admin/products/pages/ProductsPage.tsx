// React
import { RefObject, useEffect, useRef, useState } from 'react';
// Products
import { useEmptyTheProductsRef } from '@/features/admin/products/hooks/useEmptyTheProductsRef';
import ProductsTable from '@/features/admin/products/components/tables/ProductsTable';
import AddProductForm from '@/features/admin/products/components/forms/AddProductsForm';
import DetailsProductForm from '@/features/admin/products/components/forms/DetailsProductsForm';
import ModifyProductForm from '@/features/admin/products/components/forms/ModifyProductsForm';
import { productsStore } from '@/features/admin/products/context/productsStore';
// Shared
import TitleSection from '@/shared/components/bases/TitleSection';
import SearchSection from '@/shared/components/bases/SearchSection';
import AddSection from '@/shared/components/bases/AddSection';
import DinamicContentSection from '@/shared/components/bases/DinamicContentSection';
import TableSection from '@/shared/components/bases/TableSection';
import PaginationSection from '@/shared/components/bases/PaginationSection';
import FloatingCounter from '@/shared/components/counters/FloatingCounter';
import AddButton from '@/shared/components/buttons/AddButton';
import SearchBar from '@/shared/components/inputs/SearchBar';
import Pagination from '@/shared/components/tables/Pagination';
import { deleteAlert } from '@/shared/sweet/DeleteAlert';
import LoadingSpinner from '@/shared/components/loading/LoadingSpinner';
import { paginationStore } from '@/shared/context/paginationStore';

const ProductsPage = () => {
  // ========== USESTATE ========== //
  // Estado para manejar el Id del producto
  const [productId, setProductId] = useState<number | null>(null);

  // Estado para manejar el ordenamiento de la tabla
  const [orderTable, setOrderTable] = useState('');
  // Estado para manejar la busqueda de la tabla
  const [searchInput, setSearchInput] = useState<string | null>(null);

  // Estado para mostrar las ventanas modales
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showModifyModal, setShowModifyModal] = useState(false);

  // ========== HOOKS ========== //
  // Referencia para la busqueda de la tabla
  const emptyTheProductsRef = useEmptyTheProductsRef();

  // ========== USEREF ========== //
  // Referencia para la busqueda de la tabla
  const searchInputRef: RefObject<HTMLInputElement | null> = useRef(null);

  // ========== CONTEXT ========== //
  // Atributos
  const productsCounter = productsStore(state => state.productsCounter);
  const productsList = productsStore(state => state.productsList);
  const isLoadingProducts = productsStore(state => state.isLoadingProducts);
  // const errorMessageProducts = productsStore(state => state.errorMessageProducts);

  // Metodos
  const getProductsCounter = productsStore(state => state.getProductsCounter);
  const getProducts = productsStore(state => state.getProducts);
  const deleteProduct = productsStore(state => state.deleteProduct);
  const changeStateProduct = productsStore(state => state.changeStateProduct);
  const clearProduct = productsStore(state => state.clearProduct);

  // ========== PAGINATION CONTEXT ========== //
  // Metodos
  const pagination = paginationStore(state => state.pagination);

  // ========== USEEFFECT ========== //
  // Efecto cargqr la cantidad de productos
  useEffect(() => {
    isLoadingProducts && getProductsCounter();
  }, [isLoadingProducts, getProductsCounter]);

  // Efecto para filtrar la tabla de productos
  useEffect(() => {
    setTimeout(async () => {
      await getProducts(searchInput ? searchInput : '', orderTable ? orderTable : '');
    }, 500);
  }, [orderTable, setOrderTable, searchInput, setSearchInput, pagination]);

  // ========== HANDLERS ========== //
  // Metodo para eliminar un producto
  const handleDeleteProduct = (product_id: number) => {
    deleteAlert(
      '¿Eliminar producto?',
      'Se ha eliminado el producto correctamente',
      '¿Estas seguro que deseas eliminar este producto?',
      'Si, eliminar',
      '¡Eliminado correctamente!',
      () => deleteProduct(Number(product_id))
    );
  };

  // Metodo para cambiar el estado del producto
  const handleChangeStateProduct = (id: number, data: boolean) => {
    changeStateProduct(id, !data);
  };

  // Metodo para obtener el formulario por arbir y enviar el producto al formulario
  const handleShowModal = (id: number, type: string, data: any) => {
    setProductId(id);

    switch (type) {
      case 'changeState':
        handleChangeStateProduct(id, data);
        break;
      case 'details':
        setShowDetailsModal(true);
        break;
      case 'modify':
        setShowModifyModal(true);
        break;
      case 'delete':
        handleDeleteProduct(id);
        break;
      default:
        break;
    }
  };

  // Metodo para cerrar todas las modales de la tabla (Agregar, Detalles, modificar y eliminar)
  const handleCloseModal = async () => {
    setShowAddModal(false);
    setShowDetailsModal(false);
    setShowModifyModal(false);
    emptyTheProductsRef();
    clearProduct();
  };

  return (
    // Renderiza todo el contenido del modulo
    <>
      {/* Seccion para el titulo */}
      <TitleSection>
        <h2 className="text-gradient">Productos</h2>
        <FloatingCounter counter={productsCounter} />
      </TitleSection>

      {/* Seccion para la barra de busqueda */}
      <SearchSection>
        <SearchBar
          placeholder="🔎 Buscar..."
          type="text"
          ref={searchInputRef}
          action={() =>
            setSearchInput(searchInputRef.current ? searchInputRef.current.value : null)
          }
        />
      </SearchSection>

      {/* Seccion para el boton de agregar */}
      <AddSection>
        <AddButton
          text="Agregar"
          icon="gravity-ui:circle-plus"
          action={() => setShowAddModal(true)}
        />
      </AddSection>

      {/* Seccion para el contenido dinamico del modulo */}
      <DinamicContentSection>
        {/* Seccion para la tabla */}
        <TableSection>
          {isLoadingProducts ? (
            <LoadingSpinner />
          ) : (
            productsList.length > 0 && (
              <ProductsTable
                data={productsList}
                order={orderTable}
                setOrder={setOrderTable}
                handleShowModal={handleShowModal}
              />
            )
          )}
        </TableSection>

        {/* Seccion para la paginacion */}
        <PaginationSection>
          <Pagination quantity={productsCounter} />
        </PaginationSection>
      </DinamicContentSection>

      {/* Seccion para los modales de agregar, modificar y ver detalles */}
      {showAddModal && (
        <AddProductForm showAddModal={showAddModal} actionOnClose={handleCloseModal} />
      )}

      {productId && showDetailsModal && (
        <DetailsProductForm
          codigo_productos={productId}
          showDetailsModal={showDetailsModal}
          actionOnClose={handleCloseModal}
        />
      )}

      {productId && showModifyModal && (
        <ModifyProductForm
          codigo_productos={productId}
          showModifyModal={showModifyModal}
          actionOnClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default ProductsPage;
