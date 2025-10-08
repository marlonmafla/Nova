import pymongo
from pymongo import MongoClient

# Configuración de la base de datos
client = MongoClient('mongodb://localhost:27017/')
db = client['fashionlab']
collection = db['products']

def check_product_structure():
    print("🔍 Buscando producto 'Bolso de Mano'...")
    
    # Buscar el producto
    product = collection.find_one({'nombre': 'Bolso de Mano'})
    
    if product:
        print("✅ Producto encontrado!")
        print("\n📋 Campos del producto:")
        for key, value in product.items():
            print(f"  {key}: {value}")
        
        print(f"\n🖼️ Campo de imagen:")
        print(f"  imagen_principal: {product.get('imagen_principal', 'NO ENCONTRADO')}")
        print(f"  imagen_url: {product.get('imagen_url', 'NO ENCONTRADO')}")
        
    else:
        print("❌ Producto 'Bolso de Mano' no encontrado")
        
        # Buscar productos similares
        print("\n🔍 Buscando productos con 'bolso' en el nombre...")
        similar_products = list(collection.find({'nombre': {'$regex': 'bolso', '$options': 'i'}}))
        
        if similar_products:
            print(f"📦 Encontrados {len(similar_products)} productos similares:")
            for prod in similar_products:
                print(f"  - {prod.get('nombre', 'Sin nombre')}")
        else:
            print("❌ No se encontraron productos similares")

if __name__ == "__main__":
    check_product_structure()