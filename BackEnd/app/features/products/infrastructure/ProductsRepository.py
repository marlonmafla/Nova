# Python
import decimal
from typing import List, Optional
from bson import ObjectId
from datetime import datetime

# DTOs
from app.features.products.DTOs.ProductsDTO import (
    ProductsDTO, ProductCreateDTO, ProductUpdateDTO, ProductResponseDTO
)
# Model
from app.features.products.domain.ProductsModel import ProductsModel
# Domain
from app.features.products.domain.Product import Product
# Related domains
from app.features.categories.domain.Category import Category
from app.features.Brands.domain.Brand import Brand
from app.features.colors.domain.Color import Color
from app.features.sizes.domain.Size import Size
# Shared
from app.shared.exceptions.AppException import AppException


class ProductsRepository:
    def __init__(self):
        pass

    async def get_all_products(self, include_details: bool = False) -> List[ProductResponseDTO]:
        """Obtiene todos los productos con opción de incluir detalles de relaciones"""
        products = await Product.find_all().to_list()
        
        if not include_details:
            return [self._product_to_response_dto(product) for product in products]
        
        # Incluir detalles de categorías, marcas, tallas y colores
        result = []
        for product in products:
            response_dto = self._product_to_response_dto(product)
            
            # Obtener información de categoría
            if product.codigo_categoria:
                category = await Category.get(product.codigo_categoria)
                if category:
                    response_dto.categoria_info = {
                        "id": str(category.id),
                        "nombre": category.nombre,
                        "estado": category.estado
                    }
            
            # Obtener información de marca
            if product.codigo_marca:
                brand = await Brand.get(product.codigo_marca)
                if brand:
                    response_dto.marca_info = {
                        "id": str(brand.id),
                        "name": brand.name,
                        "description": brand.description,
                        "state": brand.state
                    }
            
            # Obtener información de tallas
            if product.tallas_disponibles:
                sizes = await Size.find({"_id": {"$in": product.tallas_disponibles}}).to_list()
                response_dto.tallas_info = [
                    {
                        "id": str(size.id),
                        "name": size.name,
                        "description": size.description,
                        "state": size.state
                    } for size in sizes
                ]
            
            # Obtener información de colores
            if product.colores_disponibles:
                colors = await Color.find({"_id": {"$in": product.colores_disponibles}}).to_list()
                response_dto.colores_info = [
                    {
                        "id": str(color.id),
                        "name": color.name,
                        "hex_code": color.hex_code,
                        "description": color.description,
                        "state": color.state
                    } for color in colors
                ]
            
            result.append(response_dto)
        
        return result

    async def get_product_by_id(self, product_id: str, include_details: bool = False) -> Optional[ProductResponseDTO]:
        """Obtiene un producto por su ID"""
        try:
            product = await Product.get(ObjectId(product_id))
            if not product:
                return None
            
            response_dto = self._product_to_response_dto(product)
            
            if include_details:
                # Incluir detalles como en get_all_products
                if product.codigo_categoria:
                    category = await Category.get(product.codigo_categoria)
                    if category:
                        response_dto.categoria_info = {
                            "id": str(category.id),
                            "nombre": category.nombre,
                            "estado": category.estado
                        }
                
                if product.codigo_marca:
                    brand = await Brand.get(product.codigo_marca)
                    if brand:
                        response_dto.marca_info = {
                            "id": str(brand.id),
                            "name": brand.name,
                            "description": brand.description,
                            "state": brand.state
                        }
                
                if product.tallas_disponibles:
                    sizes = await Size.find({"_id": {"$in": product.tallas_disponibles}}).to_list()
                    response_dto.tallas_info = [
                        {
                            "id": str(size.id),
                            "name": size.name,
                            "description": size.description,
                            "state": size.state
                        } for size in sizes
                    ]
                
                if product.colores_disponibles:
                    colors = await Color.find({"_id": {"$in": product.colores_disponibles}}).to_list()
                    response_dto.colores_info = [
                        {
                            "id": str(color.id),
                            "name": color.name,
                            "hex_code": color.hex_code,
                            "description": color.description,
                            "state": color.state
                        } for color in colors
                    ]
            
            return response_dto
            
        except Exception as e:
            raise AppException(f"Error obteniendo producto: {str(e)}")

    async def get_products_by_category(self, category_id: str) -> List[ProductResponseDTO]:
        """Obtiene productos por categoría"""
        try:
            products = await Product.find({"codigo_categoria": ObjectId(category_id)}).to_list()
            return [self._product_to_response_dto(product) for product in products]
        except Exception as e:
            raise AppException(f"Error obteniendo productos por categoría: {str(e)}")

    async def get_products_by_brand(self, brand_id: str) -> List[ProductResponseDTO]:
        """Obtiene productos por marca"""
        try:
            products = await Product.find({"codigo_marca": ObjectId(brand_id)}).to_list()
            return [self._product_to_response_dto(product) for product in products]
        except Exception as e:
            raise AppException(f"Error obteniendo productos por marca: {str(e)}")

    async def search_products(self, search_term: str) -> List[ProductResponseDTO]:
        """Busca productos por nombre o referencia"""
        try:
            products = await Product.find({
                "$or": [
                    {"nombre": {"$regex": search_term, "$options": "i"}},
                    {"referencia": {"$regex": search_term, "$options": "i"}},
                    {"descripcion": {"$regex": search_term, "$options": "i"}}
                ]
            }).to_list()
            return [self._product_to_response_dto(product) for product in products]
        except Exception as e:
            raise AppException(f"Error buscando productos: {str(e)}")

    async def add_product(self, product_dto: ProductCreateDTO) -> ProductResponseDTO:
        """Crea un nuevo producto"""
        try:
            # Validar que la categoría existe
            if product_dto.codigo_categoria:
                category = await Category.get(product_dto.codigo_categoria)
                if not category:
                    raise AppException("La categoría especificada no existe")
            
            # Validar que la marca existe
            if product_dto.codigo_marca:
                brand = await Brand.get(product_dto.codigo_marca)
                if not brand:
                    raise AppException("La marca especificada no existe")
            
            # Validar tallas
            if product_dto.tallas_disponibles:
                sizes = await Size.find({"_id": {"$in": product_dto.tallas_disponibles}}).to_list()
                if len(sizes) != len(product_dto.tallas_disponibles):
                    raise AppException("Una o más tallas especificadas no existen")
            
            # Validar colores
            if product_dto.colores_disponibles:
                colors = await Color.find({"_id": {"$in": product_dto.colores_disponibles}}).to_list()
                if len(colors) != len(product_dto.colores_disponibles):
                    raise AppException("Uno o más colores especificados no existen")
            
            new_product = Product(**product_dto.model_dump())
            await new_product.insert()
            return self._product_to_response_dto(new_product)
            
        except AppException:
            raise
        except Exception as e:
            raise AppException(f"Error creando producto: {str(e)}")

    async def update_product(self, product_id: str, product_dto: ProductUpdateDTO) -> ProductResponseDTO:
        """Actualiza un producto existente"""
        try:
            existing_product = await Product.get(ObjectId(product_id))
            if not existing_product:
                raise AppException("Producto no encontrado")
            
            # Validaciones similares a add_product para campos que se están actualizando
            update_data = product_dto.model_dump(exclude_unset=True)
            
            if "codigo_categoria" in update_data and update_data["codigo_categoria"]:
                category = await Category.get(update_data["codigo_categoria"])
                if not category:
                    raise AppException("La categoría especificada no existe")
            
            if "codigo_marca" in update_data and update_data["codigo_marca"]:
                brand = await Brand.get(update_data["codigo_marca"])
                if not brand:
                    raise AppException("La marca especificada no existe")
            
            if "tallas_disponibles" in update_data and update_data["tallas_disponibles"]:
                sizes = await Size.find({"_id": {"$in": update_data["tallas_disponibles"]}}).to_list()
                if len(sizes) != len(update_data["tallas_disponibles"]):
                    raise AppException("Una o más tallas especificadas no existen")
            
            if "colores_disponibles" in update_data and update_data["colores_disponibles"]:
                colors = await Color.find({"_id": {"$in": update_data["colores_disponibles"]}}).to_list()
                if len(colors) != len(update_data["colores_disponibles"]):
                    raise AppException("Uno o más colores especificados no existen")
            
            # Actualizar campos
            for key, value in update_data.items():
                setattr(existing_product, key, value)
            
            existing_product.updated_at = datetime.now()
            await existing_product.save()
            
            return self._product_to_response_dto(existing_product)
            
        except AppException:
            raise
        except Exception as e:
            raise AppException(f"Error actualizando producto: {str(e)}")

    async def delete_product(self, product_id: str) -> bool:
        """Elimina un producto"""
        try:
            product = await Product.get(ObjectId(product_id))
            if not product:
                raise AppException("Producto no encontrado")
            
            await product.delete()
            return True
            
        except AppException:
            raise
        except Exception as e:
            raise AppException(f"Error eliminando producto: {str(e)}")

    async def change_state_product(self, product_id: str, new_state: bool) -> ProductResponseDTO:
        """Cambia el estado de un producto"""
        try:
            product = await Product.get(ObjectId(product_id))
            if not product:
                raise AppException("Producto no encontrado")
            
            product.estado = new_state
            product.updated_at = datetime.now()
            await product.save()
            
            return self._product_to_response_dto(product)
            
        except AppException:
            raise
        except Exception as e:
            raise AppException(f"Error cambiando estado del producto: {str(e)}")

    async def update_stock(self, product_id: str, new_stock: int) -> ProductResponseDTO:
        """Actualiza el stock de un producto"""
        try:
            product = await Product.get(ObjectId(product_id))
            if not product:
                raise AppException("Producto no encontrado")
            
            product.stock_actual = new_stock
            product.updated_at = datetime.now()
            await product.save()
            
            return self._product_to_response_dto(product)
            
        except AppException:
            raise
        except Exception as e:
            raise AppException(f"Error actualizando stock: {str(e)}")

    async def get_low_stock_products(self) -> List[ProductResponseDTO]:
        """Obtiene productos con stock bajo (stock_actual <= stock_minimo)"""
        try:
            products = await Product.find({
                "$expr": {"$lte": ["$stock_actual", "$stock_minimo"]}
            }).to_list()
            return [self._product_to_response_dto(product) for product in products]
        except Exception as e:
            raise AppException(f"Error obteniendo productos con stock bajo: {str(e)}")

    def _product_to_response_dto(self, product: Product) -> ProductResponseDTO:
        """Convierte un Product a ProductResponseDTO"""
        return ProductResponseDTO(
            id=str(product.id),
            codigo_producto=product.codigo_producto,
            nombre=product.nombre,
            descripcion=product.descripcion,
            referencia=product.referencia,
            precio_unitario=product.precio_unitario,
            margen_detail=product.margen_detail,
            margen_mayorista=product.margen_mayorista,
            tipo_venta=getattr(product, 'tipo_venta', 'detalle'),
            stock_minimo=product.stock_minimo,
            stock_actual=product.stock_actual,
            estado=product.estado,
            codigo_categoria=str(product.codigo_categoria) if product.codigo_categoria else None,
            codigo_marca=str(product.codigo_marca) if product.codigo_marca else None,
            tallas_disponibles=[str(talla_id) for talla_id in product.tallas_disponibles],
            colores_disponibles=[str(color_id) for color_id in product.colores_disponibles],
            imagenes=product.imagenes,
            imagen_principal=product.imagen_principal,
            created_at=product.created_at.isoformat() if product.created_at else None,
            updated_at=product.updated_at.isoformat() if product.updated_at else None
        )
