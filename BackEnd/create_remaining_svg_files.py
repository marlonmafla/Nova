import os

def create_svg_files():
    """Create all missing SVG files for products"""
    
    # Directory for images
    images_dir = "static/images"
    
    # SVG templates for different product types
    svg_templates = {
        "bolso-de-mano.svg": """<svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bagGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#8E24AA;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#7B1FA2;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="#f8f9fa"/>
  <ellipse cx="200" cy="220" rx="80" ry="60" fill="url(#bagGradient)" stroke="#4A148C" stroke-width="2"/>
  <path d="M140 180 Q200 160 260 180" fill="none" stroke="#4A148C" stroke-width="3"/>
  <circle cx="170" cy="200" r="3" fill="#4A148C"/>
  <text x="200" y="380" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#333">Bolso de Mano</text>
</svg>""",
        
        "shorts-deportivos.svg": """<svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="shortsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#FF9800;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#F57C00;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="#f8f9fa"/>
  <rect x="130" y="150" width="140" height="120" fill="url(#shortsGradient)" stroke="#E65100" stroke-width="2" rx="5"/>
  <rect x="130" y="150" width="65" height="120" fill="url(#shortsGradient)" stroke="#E65100" stroke-width="2" rx="5"/>
  <rect x="205" y="150" width="65" height="120" fill="url(#shortsGradient)" stroke="#E65100" stroke-width="2" rx="5"/>
  <rect x="125" y="150" width="150" height="12" fill="#E65100" rx="2"/>
  <text x="200" y="380" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#333">Shorts Deportivos</text>
</svg>""",
        
        "camisa-casual-azul.svg": """<svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="shirtBlueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#2196F3;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#1976D2;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="#f8f9fa"/>
  <rect x="120" y="120" width="160" height="220" fill="url(#shirtBlueGradient)" stroke="#0D47A1" stroke-width="2" rx="5"/>
  <rect x="100" y="130" width="40" height="80" fill="url(#shirtBlueGradient)" stroke="#0D47A1" stroke-width="2" rx="15"/>
  <rect x="260" y="130" width="40" height="80" fill="url(#shirtBlueGradient)" stroke="#0D47A1" stroke-width="2" rx="15"/>
  <rect x="120" y="120" width="160" height="25" fill="#0D47A1" rx="5"/>
  <circle cx="140" cy="160" r="3" fill="#0D47A1"/>
  <circle cx="140" cy="180" r="3" fill="#0D47A1"/>
  <circle cx="140" cy="200" r="3" fill="#0D47A1"/>
  <text x="200" y="380" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#333">Camisa Casual Azul</text>
</svg>""",
        
        "pantalon-jeans-clasico.svg": """<svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="jeansClassicGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1565C0;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#0D47A1;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="#f8f9fa"/>
  <rect x="140" y="80" width="120" height="280" fill="url(#jeansClassicGradient)" stroke="#01579B" stroke-width="2" rx="5"/>
  <rect x="140" y="200" width="55" height="160" fill="url(#jeansClassicGradient)" stroke="#01579B" stroke-width="2" rx="3"/>
  <rect x="205" y="200" width="55" height="160" fill="url(#jeansClassicGradient)" stroke="#01579B" stroke-width="2" rx="3"/>
  <rect x="135" y="80" width="130" height="15" fill="#01579B" rx="2"/>
  <rect x="150" y="120" width="30" height="40" fill="none" stroke="#01579B" stroke-width="1.5" rx="3"/>
  <rect x="220" y="120" width="30" height="40" fill="none" stroke="#01579B" stroke-width="1.5" rx="3"/>
  <text x="200" y="380" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#333">Pantalón Jeans Clásico</text>
</svg>""",
        
        "zapatos-deportivos.svg": """<svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="shoesGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#424242;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#212121;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="#f8f9fa"/>
  <ellipse cx="200" cy="250" rx="100" ry="40" fill="url(#shoesGradient)" stroke="#000000" stroke-width="2"/>
  <ellipse cx="200" cy="230" rx="90" ry="35" fill="url(#shoesGradient)" stroke="#000000" stroke-width="2"/>
  <rect x="150" y="200" width="100" height="30" fill="url(#shoesGradient)" stroke="#000000" stroke-width="2" rx="5"/>
  <circle cx="170" cy="215" r="3" fill="#FFFFFF"/>
  <circle cx="185" cy="215" r="3" fill="#FFFFFF"/>
  <circle cx="200" cy="215" r="3" fill="#FFFFFF"/>
  <circle cx="215" cy="215" r="3" fill="#FFFFFF"/>
  <circle cx="230" cy="215" r="3" fill="#FFFFFF"/>
  <text x="200" y="380" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#333">Zapatos Deportivos</text>
</svg>"""
    }
    
    # Create the files
    for filename, content in svg_templates.items():
        filepath = os.path.join(images_dir, filename)
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Created: {filepath}")
    
    print(f"\nCreated {len(svg_templates)} SVG files successfully!")

if __name__ == "__main__":
    create_svg_files()