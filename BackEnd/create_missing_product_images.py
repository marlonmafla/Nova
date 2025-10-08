import os
import pymongo
from pymongo import MongoClient

# Configuración de la base de datos
client = MongoClient('mongodb://localhost:27017/')
db = client['fashionlab']
collection = db['products']

# Directorio donde se guardarán las imágenes
images_dir = "static/images"

def create_svg_content(product_name, color, category):
    """Genera contenido SVG basado en el tipo de producto y color"""
    
    # Colores para SVG
    color_map = {
        'Azul': '#3B82F6',
        'Verde': '#10B981',
        'Negro': '#000000',
        'Blanco': '#FFFFFF',
        'Rojo': '#EF4444',
        'Amarillo': '#F59E0B',
        'Rosa': '#EC4899',
        'Púrpura': '#8B5CF6'
    }
    
    main_color = color_map.get(color, '#6B7280')
    secondary_color = '#E5E7EB'
    
    # Templates SVG por categoría
    if category.lower() in ['camiseta', 'camisa', 'blusa']:
        return f'''<svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="shirtGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:{main_color};stop-opacity:1" />
      <stop offset="100%" style="stop-color:{main_color};stop-opacity:0.7" />
    </linearGradient>
  </defs>
  
  <!-- Camiseta -->
  <path d="M120 80 L120 60 Q120 40 140 40 L260 40 Q280 40 280 60 L280 80 L320 100 L320 140 L300 140 L300 360 Q300 380 280 380 L120 380 Q100 380 100 360 L100 140 L80 140 L80 100 Z" 
        fill="url(#shirtGradient)" stroke="{secondary_color}" stroke-width="2"/>
  
  <!-- Cuello -->
  <ellipse cx="200" cy="60" rx="30" ry="20" fill="{secondary_color}" stroke="{main_color}" stroke-width="2"/>
  
  <!-- Texto -->
  <text x="200" y="320" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="white">{product_name}</text>
</svg>'''
    
    elif category.lower() in ['pantalón', 'jeans', 'shorts']:
        return f'''<svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="pantsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:{main_color};stop-opacity:1" />
      <stop offset="100%" style="stop-color:{main_color};stop-opacity:0.7" />
    </linearGradient>
  </defs>
  
  <!-- Pantalón -->
  <path d="M140 50 L260 50 Q280 50 280 70 L280 200 L270 200 L270 350 Q270 370 250 370 L220 370 Q200 370 200 350 L200 200 L200 200 L200 350 Q200 370 180 370 L150 370 Q130 370 130 350 L130 200 L120 200 L120 70 Q120 50 140 50 Z" 
        fill="url(#pantsGradient)" stroke="{secondary_color}" stroke-width="2"/>
  
  <!-- Cinturón -->
  <rect x="120" y="50" width="160" height="20" fill="{secondary_color}" stroke="{main_color}" stroke-width="1"/>
  
  <!-- Texto -->
  <text x="200" y="320" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="white">{product_name}</text>
</svg>'''
    
    elif category.lower() in ['vestido', 'falda']:
        return f'''<svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="dressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:{main_color};stop-opacity:1" />
      <stop offset="100%" style="stop-color:{main_color};stop-opacity:0.7" />
    </linearGradient>
  </defs>
  
  <!-- Vestido -->
  <path d="M150 60 Q150 40 170 40 L230 40 Q250 40 250 60 L250 120 L280 120 L320 350 Q320 370 300 370 L100 370 Q80 370 80 350 L120 120 L150 120 Z" 
        fill="url(#dressGradient)" stroke="{secondary_color}" stroke-width="2"/>
  
  <!-- Cuello -->
  <ellipse cx="200" cy="60" rx="25" ry="15" fill="{secondary_color}" stroke="{main_color}" stroke-width="2"/>
  
  <!-- Texto -->
  <text x="200" y="320" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="white">{product_name}</text>
</svg>'''
    
    elif category.lower() in ['chaqueta', 'sudadera']:
        return f'''<svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="jacketGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:{main_color};stop-opacity:1" />
      <stop offset="100%" style="stop-color:{main_color};stop-opacity:0.7" />
    </linearGradient>
  </defs>
  
  <!-- Chaqueta -->
  <path d="M100 80 L100 60 Q100 40 120 40 L280 40 Q300 40 300 60 L300 80 L340 100 L340 160 L320 160 L320 360 Q320 380 300 380 L100 380 Q80 380 80 360 L80 160 L60 160 L60 100 Z" 
        fill="url(#jacketGradient)" stroke="{secondary_color}" stroke-width="2"/>
  
  <!-- Cuello -->
  <path d="M160 40 L160 80 L200 60 L240 80 L240 40" fill="{secondary_color}" stroke="{main_color}" stroke-width="2"/>
  
  <!-- Botones -->
  <circle cx="200" cy="120" r="5" fill="{secondary_color}"/>
  <circle cx="200" cy="160" r="5" fill="{secondary_color}"/>
  <circle cx="200" cy="200" r="5" fill="{secondary_color}"/>
  
  <!-- Texto -->
  <text x="200" y="320" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="white">{product_name}</text>
</svg>'''
    
    else:
        # Template genérico
        return f'''<svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="genericGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:{main_color};stop-opacity:1" />
      <stop offset="100%" style="stop-color:{main_color};stop-opacity:0.7" />
    </linearGradient>
  </defs>
  
  <!-- Forma genérica -->
  <rect x="80" y="80" width="240" height="280" rx="20" ry="20" 
        fill="url(#genericGradient)" stroke="{secondary_color}" stroke-width="2"/>
  
  <!-- Texto -->
  <text x="200" y="200" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="white">{category}</text>
  <text x="200" y="230" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="white">{color}</text>
</svg>'''

def generate_filename_from_url(image_url):
    """Extrae el nombre del archivo de la URL de imagen"""
    if '/static/images/' in image_url:
        return image_url.split('/static/images/')[-1]
    return None

def main():
    print("🔍 Buscando productos sin imágenes...")
    
    # Obtener todos los productos
    products = list(collection.find({}))
    print(f"📦 Encontrados {len(products)} productos en total")
    
    missing_images = set()
    created_count = 0
    
    for product in products:
        image_url = product.get('imagen_principal', '')
        filename = generate_filename_from_url(image_url)
        
        if filename:
            file_path = os.path.join(images_dir, filename)
            
            # Si la imagen no existe, crearla
            if not os.path.exists(file_path):
                missing_images.add(filename)
                
                # Crear el contenido SVG
                product_name = product.get('nombre', 'Producto')
                color = product.get('color', 'Gris')
                category = product.get('categoria', 'Producto')
                
                svg_content = create_svg_content(product_name, color, category)
                
                # Crear el archivo
                try:
                    with open(file_path, 'w', encoding='utf-8') as f:
                        f.write(svg_content)
                    print(f"✅ Creado: {filename}")
                    created_count += 1
                except Exception as e:
                    print(f"❌ Error creando {filename}: {e}")
    
    print(f"\n📊 Resumen:")
    print(f"   - Imágenes faltantes encontradas: {len(missing_images)}")
    print(f"   - Imágenes creadas exitosamente: {created_count}")
    
    if created_count > 0:
        print(f"\n🎉 ¡Todas las imágenes han sido creadas! Ahora deberías poder ver las imágenes en el frontend.")
    else:
        print(f"\n✅ No se encontraron imágenes faltantes.")

if __name__ == "__main__":
    main()