-- Initial database schema for MedVerifyNG

CREATE TABLE IF NOT EXISTS products (
  id VARCHAR(255) PRIMARY KEY,
  name VARCHAR(500) NOT NULL,
  reg_no VARCHAR(50),
  barcode VARCHAR(50),
  manufacturer VARCHAR(500),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_products_name ON products(LOWER(name));
CREATE INDEX idx_products_reg_no ON products(UPPER(reg_no));
CREATE INDEX idx_products_barcode ON products(barcode);

CREATE TABLE IF NOT EXISTS verification_lookups (
  id VARCHAR(255) PRIMARY KEY,
  input_type VARCHAR(20) NOT NULL,
  input_value VARCHAR(500) NOT NULL,
  normalized_query VARCHAR(500),
  status VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_lookups_created_at ON verification_lookups(created_at DESC);

-- Sample data (optional, for testing)
INSERT INTO products (id, name, reg_no, manufacturer) VALUES
  ('prod-1', 'Paracetamol 500mg Tablets', 'A4-1234', 'Pharma Ltd'),
  ('prod-2', 'Amoxicillin 250mg Capsules', 'B5-2345', 'MediCorp'),
  ('prod-3', 'Ibuprofen 400mg Tablets', 'C6-3456', 'HealthCare Inc')
ON CONFLICT (id) DO NOTHING;
