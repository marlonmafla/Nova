// src/features/admin/orders/pages/OrdersPage.tsx

import { RefObject, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
// Shared
import FloatingCounter from '@/shared/components/counters/FloatingCounter';
import AddButton from '@/shared/components/buttons/AddButton';
import SearchBar from '@/shared/components/inputs/SearchBar';
import Pagination from '@/shared/components/tables/Pagination';
import { addAlert } from '@/shared/sweet/AddAlert';
// Orders
import { IOrdersModel } from '@/features/admin/orders/interfaces/IOrdersModel';
import { IOrdersRef } from '@/features/admin/orders/interfaces/refs/IOrdersRef';
import OrdersTable from '@/features/admin/orders/components/tables/OrdersTable';
import DetailsOrderForm from '@/features/admin/orders/components/forms/DetailsOrderForm';
import { formatDate } from '@/shared/hooks/formatDate';
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

const OrdersPage = () => {
    // ========== USESTATE ========== //
    // Estado para la paginacion de la tabla
    const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
    // Estado para el filtrado (Busqueda) en la tabla
    const [globalFilter, setGlobalFilter] = useState('');
    // Estado para mostrar las ventanas modales
    const [showDetailsModal, setShowDetailsModal] = useState(false);
    // Estado para guardar el pedido que se mostrara en el formulario
    const [order, setOrder] = useState<IOrdersModel | null>(null);

    // ========== USEREF ========== //
    // Referencia para la busqueda de la tabla
    const searchInputRef: RefObject<HTMLInputElement | null> = useRef(null);
    // Referencia para la cantidad de registros a mostrar en la tabla
    const pagesNumberRef: RefObject<HTMLSelectElement | null> = useRef(null);
    // Referencias para los campos de los pedidos en el formulario
    const ordersRef: IOrdersRef = {
        codigo_venta: useRef<HTMLInputElement | null>(null),
        id_cliente: useRef<HTMLSelectElement | null>(null),
        fecha_venta: useRef<HTMLInputElement | null>(null),
        total: useRef<HTMLInputElement | null>(null),
        estado: useRef<HTMLInputElement | null>(null),
    };

    // ========== USEEFFECT ========== //
    // Efecto para llenar los campos del formulario al agregarse un pedido
    useEffect(() => {
        order && fillOutTheRefs(order);
    }, [order]);

    // ========== HANDLERS ========== //
    // Metodo para cambiar la cantidad de registros a mostrar en la tabla
    const handleChangePage = () => {
        if (pagesNumberRef.current) {
            const selectedValue = Number(pagesNumberRef.current.value);
            setPagination({ ...pagination, pageSize: selectedValue });
        }
    };

    // Metodo para escuchar el input de busqueda y pararlo a la tabla para hacer la busqueda
    const handleSearchInTable = () => {
        setTimeout(() => {
            searchInputRef.current && setGlobalFilter(searchInputRef.current.value);
        }, 300);
    };

    // Metodo para obtener el formulario por arbir y enviar el pedido al formulario
    const handleShowModal = (id: number, type: string) => {
        const order = getOrderById(id);
        setOrder(order);

        switch (type) {
            case 'changeState':
                console.log('Prueba de boton');
                break;
            case 'details':
                setShowDetailsModal(true);
                break;
            default:
                break;
        }
    };

    // Metodo para cerrar todas las modales de la tabla (Detalles, modificar y eliminar)
    const handleCloseModal = () => {
        setShowDetailsModal(false);
        emptyTheRefs();
        setOrder(null);
    };

    // ========== Metodos ========== //
    // Metodo para obtener un pedido por su id
    const getOrderById = (id: number) =>
        ordersData.find(element => element.codigo_venta === id) || null;

    // Metodo para llenar las referencias de providerRef con los datos del pedido
    const fillOutTheRefs = (order: IOrdersModel) => {
        ordersRef.codigo_venta.current &&
            (ordersRef.codigo_venta.current.value = String(order.codigo_venta) ?? null);
        ordersRef.id_cliente.current &&
            (ordersRef.id_cliente.current.value = String(order.id_cliente) ?? null);
        ordersRef.fecha_venta.current &&
            (ordersRef.fecha_venta.current.value = String(formatDate(order.fecha_venta)) ?? null);
        ordersRef.total.current && (ordersRef.total.current.value = String(order.total) ?? null);
        ordersRef.estado.current && (ordersRef.estado.current.value = String(order.estado) ?? null);
    };

    // Metodo para vaciar las referencias de providerRef con los datos del proveedor
    const emptyTheRefs = () => {
        ordersRef.codigo_venta.current && (ordersRef.codigo_venta.current.value = '');
        ordersRef.id_cliente.current && (ordersRef.id_cliente.current.value = '');
        ordersRef.fecha_venta.current && (ordersRef.fecha_venta.current.value = '');
        ordersRef.total.current && (ordersRef.total.current.value = '');
        ordersRef.estado.current && (ordersRef.estado.current.value = '');
    };

    return (
        <>
            {/* Seccion para el titulo */}
            <section className="row-start-1 col-span-2 flex items-center space-x-2">
                <h2 className="text-gradient">Pedidos</h2>
                <FloatingCounter />
            </section>

            {/* Seccion para la barra de busqueda */}
            <section className="row-start-2 col-span-1 self-center">
                <SearchBar
                    placeholder="🔎 Buscar..."
                    type="text"
                    ref={searchInputRef}
                    action={handleSearchInTable}
                />
            </section>

            {/* Seccion para el boton de agregar */}
            <section className="row-start-2 col-span-1 self-center justify-self-end">
                <Link to="/admin/orders/AddOrder">
                    <AddButton
                        text="Agregar"
                        icon="gravity-ui:circle-plus"
                        action={() => {}}
                    />
                </Link>
            </section>

            {/* Seccion para el contenido dinamico del modulo */}
            <section className="row-start-3 col-span-2 flex flex-col bg-[var(--negro-500)] rounded">
                {/* Seccion para la tabla */}
                <article className="flex-grow overflow-x-auto">
                    <OrdersTable
                        ordersData={ordersData}
                        globalFilter={globalFilter}
                        setGlobalFilter={setGlobalFilter}
                        pagination={pagination}
                        setPagination={setPagination}
                        handleShowModal={handleShowModal}
                    />
                </article>

                {/* Seccion para la paginacion */}
                <article className="flex justify-center items-center flex-1 border-b border-gradient min-h-[70px] max-h-[80px]">
                    <Pagination
                        pagination={pagination}
                        setPagination={setPagination}
                        totalPages={Math.ceil(ordersData.length / pagination.pageSize)}
                    />
                    <span>
                        <select ref={pagesNumberRef} onChange={handleChangePage}>
                            <option defaultValue={6}>6</option>
                            <option value="5">5</option>
                            <option value="10">10</option>
                        </select>
                    </span>
                </article>
            </section>

            {/* Seccion para los modales de agregar, modificar y ver detalles */}
            <DetailsOrderForm
                ordersRef={ordersRef}
                showDetailsModal={showDetailsModal}
                actionOnClose={handleCloseModal}
            />
        </>
    );
};

export default OrdersPage;

const ordersData: IOrdersModel[] = [
    {
        codigo_venta: 101,
        id_cliente: 101,
        fecha_venta: new Date('2025-05-30T10:00:00'),
        total: 250.75,
        estado: 'En preparacion',
    },
    {
        codigo_venta: 102,
        id_cliente: 102,
        fecha_venta: new Date('2025-05-02T14:30:00Z'),
        total: 120.0,
        estado: 'Por recoger',
    },
    {
        codigo_venta: 103,
        id_cliente: 103,
        fecha_venta: new Date('2025-05-03T09:45:00Z'),
        total: 560.4,
        estado: 'Anulado',
    },
    {
        codigo_venta: 104,
        id_cliente: 104,
        fecha_venta: new Date('2025-05-04T16:20:00Z'),
        total: 75.99,
        estado: 'Pendiente',
    },
    {
        codigo_venta: 105,
        id_cliente: 105,
        fecha_venta: new Date('2025-05-05T11:05:00Z'),
        total: 320.5,
        estado: 'Anulado',
    },
    {
        codigo_venta: 106,
        id_cliente: 101,
        fecha_venta: new Date('2025-05-06T13:55:00Z'),
        total: 89.9,
        estado: 'Por recoger',
    },
    {
        codigo_venta: 107,
        id_cliente: 106,
        fecha_venta: new Date('2025-05-07T08:00:00Z'),
        total: 430.0,
        estado: 'Realizado',
    },
    {
        codigo_venta: 108,
        id_cliente: 107,
        fecha_venta: new Date('2025-05-08T17:40:00Z'),
        total: 150.25,
        estado: 'Pendiente',
    },
    {
        codigo_venta: 109,
        id_cliente: 108,
        fecha_venta: new Date('2025-05-09T12:10:00Z'),
        total: 275.15,
        estado: 'En preparacion',
    },
    {
        codigo_venta: 110,
        id_cliente: 109,
        fecha_venta: new Date('2025-05-10T15:30:00Z'),
        total: 610.0,
        estado: 'Realizado',
    },
];
