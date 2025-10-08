import psycopg2

def check_tables():
    try:
        conn = psycopg2.connect(
            host="localhost",
            port=5432,
            user="postgres",
            password="admin123",
            dbname="FashionLab"
        )
        cursor = conn.cursor()
        
        # Verificar qué tablas existen
        cursor.execute("""
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public'
            ORDER BY table_name;
        """)
        
        tables = cursor.fetchall()
        print("Tablas encontradas en la base de datos FashionLab:")
        for table in tables:
            print(f"- {table[0]}")
            
        if not tables:
            print("No se encontraron tablas en la base de datos.")
        
        cursor.close()
        conn.close()
        
    except Exception as e:
        print(f"Error al verificar las tablas: {e}")

if __name__ == "__main__":
    check_tables()