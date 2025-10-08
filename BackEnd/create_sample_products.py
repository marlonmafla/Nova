"""
Script para crear productos de prueba en la base de datos
"""
import asyncio
import sys
import os
import random
from datetime import datetime

# Agregar el directorio del proyecto al path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.core.database import connect_to_mongo, close_mongo_connection
from app.features.products.domain.Product import Product
from app.features.categories.domain.Category import Category
from app.features.Brands.domain.Brand import Brand
from app.features.sizes.domain.Size import Size
from app.features.colors.domain.Color import Color
from app.features.productssizescolors.domain.ProductSizeColor import ProductSizeColor

async def create_categories():
    """Crear categorías de productos"""
    print("📂 Creando categorías...")
    categories_data = [
        {"nombre": "Camisetas", "codigo_categoria": 1},
        {"nombre": "Pantalones", "codigo_categoria": 2},
        {"nombre": "Vestidos", "codigo_categoria": 3},
        {"nombre": "Zapatos", "codigo_categoria": 4},
        {"nombre": "Accesorios", "codigo_categoria": 5},
        {"nombre": "Chaquetas", "codigo_categoria": 6},
        {"nombre": "Faldas", "codigo_categoria": 7},
        {"nombre": "Shorts", "codigo_categoria": 8}
    ]
    
    categories = []
    for cat_data in categories_data:
        # Verificar si la categoría ya existe
        existing_category = await Category.find_one(Category.nombre == cat_data["nombre"])
        if not existing_category:
            category = Category(
                nombre=cat_data["nombre"],
                codigo_categoria=cat_data["codigo_categoria"],
                estado=True
            )
            await category.insert()
            categories.append(category)
            print(f"  ✓ Categoría creada: {category.nombre}")
        else:
            categories.append(existing_category)
            print(f"  - Categoría ya existe: {existing_category.nombre}")
    
    return categories


async def create_brands():
    """Crear marcas de muestra"""
    print("🏷️ Creando marcas...")
    
    brands_data = [
        {"name": "FashionLab", "description": "Marca propia de moda contemporánea"},
        {"name": "Nike", "description": "Marca deportiva internacional"},
        {"name": "Adidas", "description": "Marca deportiva alemana"},
        {"name": "Zara", "description": "Marca de moda española"},
        {"name": "H&M", "description": "Marca sueca de moda rápida"},
        {"name": "Calvin Klein", "description": "Marca americana de lujo"},
        {"name": "Levi's", "description": "Marca americana de denim"},
        {"name": "Tommy Hilfiger", "description": "Marca americana de moda"},
    ]
    
    brands = []
    for brand_data in brands_data:
        # Verificar si la marca ya existe
        existing_brand = await Brand.find_one(Brand.name == brand_data["name"])
        if not existing_brand:
            brand = Brand(
                name=brand_data["name"],
                description=brand_data["description"],
                state=True,
                created_at=datetime.now(),
                updated_at=datetime.now()
            )
            await brand.insert()
            brands.append(brand)
            print(f"  ✓ Marca creada: {brand.name}")
        else:
            brands.append(existing_brand)
            print(f"  - Marca ya existe: {existing_brand.name}")
    
    return brands


async def create_sizes():
    """Crear tallas"""
    print("📏 Creando tallas...")
    sizes_data = [
        {"name": "XS", "description": "Extra pequeña"},
        {"name": "S", "description": "Pequeña"},
        {"name": "M", "description": "Mediana"},
        {"name": "L", "description": "Grande"},
        {"name": "XL", "description": "Extra grande"},
        {"name": "XXL", "description": "Doble extra grande"},
        {"name": "36", "description": "Talla 36"},
        {"name": "38", "description": "Talla 38"},
        {"name": "40", "description": "Talla 40"},
        {"name": "42", "description": "Talla 42"}
    ]
    
    sizes = []
    for size_data in sizes_data:
        # Verificar si la talla ya existe
        existing_size = await Size.find_one(Size.name == size_data["name"])
        if not existing_size:
            size = Size(
                name=size_data["name"],
                description=size_data["description"],
                state=True,
                created_at=datetime.now(),
                updated_at=datetime.now()
            )
            await size.insert()
            sizes.append(size)
            print(f"  ✓ Talla creada: {size.name}")
        else:
            sizes.append(existing_size)
            print(f"  - Talla ya existe: {existing_size.name}")
    
    return sizes


async def create_colors():
    """Crear colores"""
    print("🎨 Creando colores...")
    colors_data = [
        {"name": "Negro", "hex_code": "#000000", "description": "Color negro clásico"},
        {"name": "Blanco", "hex_code": "#FFFFFF", "description": "Color blanco puro"},
        {"name": "Azul", "hex_code": "#0066CC", "description": "Azul marino"},
        {"name": "Rojo", "hex_code": "#CC0000", "description": "Rojo vibrante"},
        {"name": "Verde", "hex_code": "#00CC66", "description": "Verde esmeralda"},
        {"name": "Amarillo", "hex_code": "#FFCC00", "description": "Amarillo brillante"},
        {"name": "Rosa", "hex_code": "#FF6699", "description": "Rosa suave"},
        {"name": "Gris", "hex_code": "#666666", "description": "Gris medio"},
        {"name": "Marrón", "hex_code": "#996633", "description": "Marrón chocolate"},
        {"name": "Beige", "hex_code": "#F5F5DC", "description": "Beige natural"}
    ]
    
    colors = []
    for color_data in colors_data:
        # Verificar si el color ya existe
        existing_color = await Color.find_one(Color.name == color_data["name"])
        if not existing_color:
            color = Color(
                name=color_data["name"],
                hex_code=color_data["hex_code"],
                description=color_data["description"],
                state=True,
                created_at=datetime.now(),
                updated_at=datetime.now()
            )
            await color.insert()
            colors.append(color)
            print(f"  ✓ Color creado: {color.name}")
        else:
            colors.append(existing_color)
            print(f"  - Color ya existe: {existing_color.name}")
    
    return colors


async def create_products(categories, brands):
    """Crear productos de muestra"""
    print("📦 Creando productos...")
    
    # Datos de productos de muestra
    products_data = [
        {
            "referencia": "CAM001",
            "nombre": "Camisa Casual Azul",
            "descripcion": "Camisa casual de algodón 100% en color azul marino",
            "precio_unitario": 25.99,
            "margen_detail": 25,
            "margen_mayorista": 15,
            "stock_minimo": 5,
            "stock_actual": 50,
            "imagenes": ["http://localhost:5000/static/images/camisa-formal.svg"],
            "imagen_principal": "http://localhost:5000/static/images/camisa-formal.svg"
        },
        {
            "referencia": "PAN002",
            "nombre": "Pantalón Jeans Clásico",
            "descripcion": "Pantalón jeans de corte clásico, mezclilla de alta calidad",
            "precio_unitario": 45.50,
            "margen_detail": 30,
            "margen_mayorista": 18,
            "stock_minimo": 3,
            "stock_actual": 30,
            "imagenes": ["http://localhost:5000/static/images/pantalon-jeans.svg"],
            "imagen_principal": "http://localhost:5000/static/images/pantalon-jeans.svg"
        },
        {
            "referencia": "ZAP003",
            "nombre": "Zapatos Deportivos",
            "descripcion": "Zapatos deportivos cómodos para uso diario",
            "precio_unitario": 65.00,
            "margen_detail": 35,
            "margen_mayorista": 20,
            "stock_minimo": 2,
            "stock_actual": 25,
            "imagenes": ["http://localhost:5000/static/images/zapatillas-deportivas.svg"],
            "imagen_principal": "http://localhost:5000/static/images/zapatillas-deportivas.svg"
        },
        {
            "referencia": "VES004",
            "nombre": "Vestido Elegante",
            "descripcion": "Vestido elegante para ocasiones especiales",
            "precio_unitario": 89.99,
            "margen_detail": 40,
            "margen_mayorista": 25,
            "stock_minimo": 2,
            "stock_actual": 15,
            "imagenes": ["http://localhost:5000/static/images/vestido-elegante.svg"],
            "imagen_principal": "http://localhost:5000/static/images/vestido-elegante.svg"
        },
        {
            "referencia": "CHQ005",
            "nombre": "Chaqueta de Cuero",
            "descripcion": "Chaqueta de cuero genuino, estilo moderno",
            "precio_unitario": 120.00,
            "margen_detail": 45,
            "margen_mayorista": 30,
            "stock_minimo": 1,
            "stock_actual": 10,
            "imagenes": ["http://localhost:5000/static/images/chaqueta-cuero.svg"],
            "imagen_principal": "http://localhost:5000/static/images/chaqueta-cuero.svg"
        },
        {
            "referencia": "FAL006",
            "nombre": "Falda Midi",
            "descripcion": "Falda midi de tela suave, perfecta para el trabajo",
            "precio_unitario": 35.75,
            "margen_detail": 28,
            "margen_mayorista": 16,
            "stock_minimo": 3,
            "stock_actual": 20,
            "imagenes": ["http://localhost:5000/static/images/falda-midi.svg"],
            "imagen_principal": "http://localhost:5000/static/images/falda-midi.svg"
        }
    ]
    
    products_created = 0
    created_products = []
    
    for product_data in products_data:
        # Verificar si el producto ya existe
        existing_product = await Product.find_one(Product.referencia == product_data["referencia"])
        
        if not existing_product:
            # Asignar categoría y marca aleatoriamente
            category = random.choice(categories)
            brand = random.choice(brands)
            
            product = Product(
                referencia=product_data["referencia"],
                nombre=product_data["nombre"],
                descripcion=product_data["descripcion"],
                precio_unitario=product_data["precio_unitario"],
                margen_detail=product_data["margen_detail"],
                margen_mayorista=product_data["margen_mayorista"],
                stock_minimo=product_data["stock_minimo"],
                stock_actual=product_data["stock_actual"],
                estado=True,
                codigo_categoria=category.id,
                codigo_marca=brand.id,
                imagenes=product_data["imagenes"],
                imagen_principal=product_data["imagen_principal"],
                created_at=datetime.now(),
                updated_at=datetime.now()
            )
            
            await product.insert()
            created_products.append(product)
            products_created += 1
        else:
            created_products.append(existing_product)
    
    print(f"  ✓ {products_created} productos creados")
    return created_products


async def create_product_size_color_combinations(products, sizes, colors):
    """Crear combinaciones de productos con tallas y colores"""
    print("🔗 Creando combinaciones producto-talla-color...")
    
    combinations_created = 0
    for product in products:
        # Seleccionar tallas aleatorias para cada producto
        selected_sizes = random.sample(sizes, min(4, len(sizes)))
        # Seleccionar colores aleatorios para cada producto
        selected_colors = random.sample(colors, min(3, len(colors)))
        
        for size in selected_sizes:
            for color in selected_colors:
                # Verificar si la combinación ya existe
                existing_combination = await ProductSizeColor.find_one({
                    "product_id": product.id,
                    "size_id": size.id,
                    "color_id": color.id
                })
                
                if not existing_combination:
                    stock = random.randint(0, 20)
                    # Calcular precio basado en el precio del producto con una variación pequeña
                    price_variation = random.uniform(0.9, 1.1)  # ±10% de variación
                    price = round(float(product.precio_unitario) * price_variation, 2)
                    
                    combination = ProductSizeColor(
                        product_id=product.id,
                        size_id=size.id,
                        color_id=color.id,
                        stock=stock,
                        price=price,
                        state=True,
                        created_at=datetime.now(),
                        updated_at=datetime.now()
                    )
                    await combination.insert()
                    combinations_created += 1
    
    print(f"  ✓ {combinations_created} combinaciones creadas")


async def create_sample_data():
    """Función principal para crear datos de muestra"""
    try:
        print("🚀 Iniciando creación de datos de prueba...")
        
        # Conectar a la base de datos
        await connect_to_mongo()
        print("✅ Conectado a la base de datos")
        
        # Crear categorías
        categories = await create_categories()
        
        # Crear marcas
        brands = await create_brands()
        
        # Crear tallas
        sizes = await create_sizes()
        
        # Crear colores
        colors = await create_colors()
        
        # Crear productos
        products = await create_products(categories, brands)
        
        # Crear combinaciones de productos-tallas-colores
        await create_product_size_color_combinations(products, sizes, colors)
        
        print("\n🎉 ¡Datos de muestra creados exitosamente!")
        print(f"📊 Resumen:")
        print(f"   - {len(categories)} categorías")
        print(f"   - {len(brands)} marcas")
        print(f"   - {len(sizes)} tallas")
        print(f"   - {len(colors)} colores")
        print(f"   - {len(products)} productos")
        
    except Exception as e:
        print(f"❌ Error al crear datos de muestra: {e}")
        raise
    finally:
        await close_mongo_connection()
        print("🔌 Conexión cerrada")


if __name__ == "__main__":
    asyncio.run(create_sample_data())