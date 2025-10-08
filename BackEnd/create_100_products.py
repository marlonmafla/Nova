import pymongo
from pymongo import MongoClient
import random

# Configuración de la base de datos
client = MongoClient('mongodb://localhost:27017/')
db = client['fashionlab']
collection = db['products']

# Tallas disponibles
sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

# Colores disponibles
colors = ['Azul', 'Verde']

# Categorías de productos
product_categories = [
    'Camiseta', 'Pantalón', 'Vestido', 'Chaqueta', 'Falda', 
    'Camisa', 'Shorts', 'Sudadera', 'Jeans', 'Blusa'
]

# Función para generar un código de producto único
def generate_product_code(index):
    return f"PROD{str(index).zfill(4)}"

# Función para crear un producto
def create_product(index, color, size):
    category = random.choice(product_categories)
    
    product = {
        "codigo_producto": generate_product_code(index),
        "nombre": f"{category} {color} Talla {size}",
        "descripcion": f"{category} de alta calidad en color {color.lower()}, talla {size}. Perfecta para cualquier ocasión.",
        "precio_unitario": round(random.uniform(25.99, 199.99), 2),
        "categoria": category,
        "talla": size,
        "color": color,
        "stock": random.randint(10, 100),
        "imagen_principal": f"http://localhost:5000/static/images/{category.lower()}-{color.lower()}-{size.lower()}.svg",
        "imagenes": [
            f"http://localhost:5000/static/images/{category.lower()}-{color.lower()}-{size.lower()}.svg",
            f"http://localhost:5000/static/images/{category.lower()}-{color.lower()}-{size.lower()}-2.svg"
        ],
        "estado": "activo",
        "fecha_creacion": "2024-01-27T10:00:00Z",
        "proveedor": "FashionLab Supplier",
        "material": "Algodón 100%",
        "cuidados": "Lavar a máquina en agua fría, no usar blanqueador",
        "rating": round(random.uniform(3.5, 5.0), 1),
        "reviews": random.randint(5, 150)
    }
    
    return product

def main():
    print("Creando 100 productos con variaciones de color y talla...")
    
    products_to_insert = []
    
    # Crear 50 productos azules
    print("Creando 50 productos azules...")
    for i in range(1, 51):
        size = sizes[(i - 1) % len(sizes)]  # Distribuir tallas de manera uniforme
        product = create_product(i, 'Azul', size)
        products_to_insert.append(product)
    
    # Crear 50 productos verdes
    print("Creando 50 productos verdes...")
    for i in range(51, 101):
        size = sizes[(i - 51) % len(sizes)]  # Distribuir tallas de manera uniforme
        product = create_product(i, 'Verde', size)
        products_to_insert.append(product)
    
    # Insertar todos los productos en la base de datos
    try:
        result = collection.insert_many(products_to_insert)
        print(f"✅ Se insertaron {len(result.inserted_ids)} productos exitosamente!")
        
        # Mostrar estadísticas
        blue_count = len([p for p in products_to_insert if p['color'] == 'Azul'])
        green_count = len([p for p in products_to_insert if p['color'] == 'Verde'])
        
        print(f"📊 Estadísticas:")
        print(f"   - Productos azules: {blue_count}")
        print(f"   - Productos verdes: {green_count}")
        print(f"   - Total de productos: {len(products_to_insert)}")
        
        # Mostrar distribución por tallas
        size_distribution = {}
        for product in products_to_insert:
            size = product['talla']
            if size not in size_distribution:
                size_distribution[size] = 0
            size_distribution[size] += 1
        
        print(f"📏 Distribución por tallas:")
        for size, count in size_distribution.items():
            print(f"   - Talla {size}: {count} productos")
            
    except Exception as e:
        print(f"❌ Error al insertar productos: {e}")

if __name__ == "__main__":
    main()