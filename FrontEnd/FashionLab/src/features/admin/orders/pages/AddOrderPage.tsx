import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Interfaces
import { IAddedProduct } from '@/shared/interfaces/tables/IAddedProduct';
import { IProductFromCard } from '@/shared/interfaces/cards/IProductFromCard';
import { IOrdersRef } from '@/features/admin/orders/interfaces/refs/IOrdersRef';
// Components
import SelectInput from '@/shared/components/selectInputs/SelectInput';
import AddButton from '@/shared/components/buttons/AddButton';
import CardCarousel from '@/shared/components/carrousel/CardCarousel';
import Card from '@/shared/components/cards/card';
import GeneralLabel from '@/shared/components/forms/Label';
import InputContainer from '@/shared/components/forms/InputContainer';
import ProductsAddedTable from '@/shared/components/tables/ListProductsTable';
import { addAlert } from '@/shared/sweet/AddAlert';
import { requiredValidate } from '@/shared/hooks/validators/requiredValidate';
import { errorAlert } from '@/shared/sweet/ErrorAlert';
import TitleSection from '@/shared/components/bases/TitleSection';

const AddOrderFormPage: React.FC = () => {
    const navigate = useNavigate();

    const ordersRef: IOrdersRef = {
        codigo_venta: useRef<HTMLInputElement | null>(null),
        id_cliente: useRef<HTMLSelectElement | null>(null),
        fecha_venta: useRef<HTMLInputElement | null>(null),
        total: useRef<HTMLInputElement | null>(null),
        estado: useRef<HTMLInputElement | null>(null),
    };

    const [productsInOrder, setProductsInOrder] = useState<IAddedProduct[]>([]);

    const handleAddOrder = () => {
        if (!requiredValidate(ordersRef.id_cliente.current?.value.trim())) {
            return errorAlert('Error al agregar', 'El cliente es obligatorio', () => {});
        }
        
        addAlert('¡Agregado!', 'Pedido agregado correctamente', () => {
            console.log('Pedido agregado', ordersRef.id_cliente.current?.value);
            navigate('/orders');
        });
    };

    const availableProducts: IProductFromCard[] = [
        {
            id: 1,
            title: 'Camiseta adidas',
            price: 100000,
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

        const existingProductIndex = productsInOrder.findIndex(
            p =>
                p.id === productCard.id.toString() &&
                p.color === productCard.color &&
                p.size === productCard.size
        );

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
                color: productCard.color,
                size: productCard.size,
            };
            setProductsInOrder(prevProducts => [...prevProducts, newProduct]);
        }
    };

    return (
        <div className="p-8">
            <TitleSection>
                <h2 className="text-gradient">Agregar Pedido</h2>
            </TitleSection>
            <div className="flex gap-8">
                {/* Lado izquierdo: Formulario y productos disponibles */}
                <div className="flex-1 bg-[var(--negro-500)] p-6 rounded-lg shadow-lg">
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

                    <h3 className="text-xl font-bold text-white my-4">Productos disponibles</h3>
                    <CardCarousel>
                        {availableProducts.map(card => (
                            <Card
                                key={card.id}
                                product={card}
                                action={productWithQty => handleAddProductToOrder(productWithQty)}
                            />
                        ))}
                    </CardCarousel>

                    {/* Botón de "Agregar" para enviar el formulario */}
                    <div className="flex justify-end mt-4">
                        <AddButton
                            text="Agregar Pedido"
                            icon="gravity-ui:circle-check"
                            action={handleAddOrder}
                        />
                    </div>
                </div>

                {/* Lado derecho: Tabla con productos agregados */}
                <div className="flex-1 bg-[var(--negro-500)] p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-bold text-white mb-4">Productos agregados al pedido</h3>
                    <ProductsAddedTable productsData={productsInOrder} />
                </div>
            </div>
        </div>
    );
};

export default AddOrderFormPage;
