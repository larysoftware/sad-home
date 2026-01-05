#!/usr/bin/env python3
"""
Script to create favicon files from logo
Requires: Pillow (pip install Pillow)
"""

try:
    from PIL import Image
    import os
    import sys

    # Input logo file
    logo_path = 'img/oflogo.webp'
    output_dir = 'img'

    if not os.path.exists(logo_path):
        print(f"Error: Logo file not found at {logo_path}")
        sys.exit(1)

    # Open the logo
    logo = Image.open(logo_path)
    
    # Convert RGBA if needed
    if logo.mode != 'RGBA':
        logo = logo.convert('RGBA')
    
    # Create different sizes
    sizes = [
        (16, 16, 'favicon-16x16.png'),
        (32, 32, 'favicon-32x32.png'),
        (180, 180, 'apple-touch-icon.png'),
        (192, 192, 'android-chrome-192x192.png'),
        (512, 512, 'android-chrome-512x512.png'),
    ]
    
    print("Creating favicon files...")
    for width, height, filename in sizes:
        # Resize with high-quality resampling
        resized = logo.resize((width, height), Image.Resampling.LANCZOS)
        output_path = os.path.join(output_dir, filename)
        resized.save(output_path, 'PNG', optimize=True)
        print(f"Created: {output_path} ({width}x{height})")
    
    # Create ICO file (favicon.ico) - contains multiple sizes
    ico_sizes = [16, 32, 48]
    ico_images = []
    for size in ico_sizes:
        resized = logo.resize((size, size), Image.Resampling.LANCZOS)
        ico_images.append(resized)
    
    ico_path = os.path.join(output_dir, 'favicon.ico')
    ico_images[0].save(ico_path, format='ICO', sizes=[(s, s) for s in ico_sizes])
    print(f"Created: {ico_path}")
    
    print("\nFavicon files created successfully!")
    print("Don't forget to add favicon.ico to the root directory if needed.")

except ImportError:
    print("Error: Pillow library not found.")
    print("Install it with: pip install Pillow")
    sys.exit(1)
except Exception as e:
    print(f"Error: {e}")
    sys.exit(1)

