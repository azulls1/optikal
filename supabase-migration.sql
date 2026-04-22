-- ============================================
-- Supabase Migration - Óptica Principal (Optikal)
-- Nomenclatura: iagentek_optikal_<tabla>
-- ============================================

-- 1. Tabla de Clientes
CREATE TABLE IF NOT EXISTS iagentek_optikal_clientes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  telefono VARCHAR(50),
  direccion TEXT,
  fecha_registro DATE DEFAULT CURRENT_DATE,
  ultima_visita DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Tabla de Productos (Inventario)
CREATE TABLE IF NOT EXISTS iagentek_optikal_productos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  sku VARCHAR(20) NOT NULL UNIQUE,
  nombre VARCHAR(255) NOT NULL,
  categoria VARCHAR(100) NOT NULL,
  marca VARCHAR(100),
  precio DECIMAL(10,2) DEFAULT 0,
  costo DECIMAL(10,2) DEFAULT 0,
  stock INTEGER DEFAULT 0,
  stock_minimo INTEGER DEFAULT 0,
  descripcion TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Tabla de Configuracion de Costos
CREATE TABLE IF NOT EXISTS iagentek_optikal_costos_config (
  id VARCHAR(50) DEFAULT 'default' PRIMARY KEY,
  margen_general DECIMAL(5,2) DEFAULT 30,
  margen_monturas DECIMAL(5,2) DEFAULT 40,
  margen_lentes DECIMAL(5,2) DEFAULT 35,
  margen_contacto DECIMAL(5,2) DEFAULT 25,
  descuento_maximo DECIMAL(5,2) DEFAULT 15,
  descuento_frecuente DECIMAL(5,2) DEFAULT 5,
  descuento_mayoreo DECIMAL(5,2) DEFAULT 10,
  impuesto DECIMAL(5,2) DEFAULT 16,
  costo_envio DECIMAL(10,2) DEFAULT 150,
  costo_instalacion DECIMAL(10,2) DEFAULT 200,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Tabla de Mensajes de Contacto
CREATE TABLE IF NOT EXISTS iagentek_optikal_contacto (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  telefono VARCHAR(50),
  mensaje TEXT NOT NULL,
  leido BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- Trigger para updated_at automatico
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_clientes_updated
  BEFORE UPDATE ON iagentek_optikal_clientes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_productos_updated
  BEFORE UPDATE ON iagentek_optikal_productos
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_costos_updated
  BEFORE UPDATE ON iagentek_optikal_costos_config
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- Row Level Security (RLS)
-- ============================================
ALTER TABLE iagentek_optikal_clientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE iagentek_optikal_productos ENABLE ROW LEVEL SECURITY;
ALTER TABLE iagentek_optikal_costos_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE iagentek_optikal_contacto ENABLE ROW LEVEL SECURITY;

-- Politicas: solo usuarios autenticados pueden leer/escribir
CREATE POLICY "Authenticated users can read clientes"
  ON iagentek_optikal_clientes FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert clientes"
  ON iagentek_optikal_clientes FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update clientes"
  ON iagentek_optikal_clientes FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete clientes"
  ON iagentek_optikal_clientes FOR DELETE TO authenticated USING (true);

CREATE POLICY "Authenticated users can read productos"
  ON iagentek_optikal_productos FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert productos"
  ON iagentek_optikal_productos FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update productos"
  ON iagentek_optikal_productos FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete productos"
  ON iagentek_optikal_productos FOR DELETE TO authenticated USING (true);

CREATE POLICY "Authenticated users can read costos"
  ON iagentek_optikal_costos_config FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can upsert costos"
  ON iagentek_optikal_costos_config FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update costos"
  ON iagentek_optikal_costos_config FOR UPDATE TO authenticated USING (true);

-- Contacto: anon puede insertar (formulario publico), authenticated puede leer
CREATE POLICY "Anyone can submit contact"
  ON iagentek_optikal_contacto FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can read contacto"
  ON iagentek_optikal_contacto FOR SELECT TO authenticated USING (true);

-- ============================================
-- Insertar config de costos por defecto
-- ============================================
INSERT INTO iagentek_optikal_costos_config (id) VALUES ('default') ON CONFLICT DO NOTHING;
