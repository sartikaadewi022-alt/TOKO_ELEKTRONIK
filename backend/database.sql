-- Create USERS table
CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password TEXT NOT NULL,
  phone VARCHAR(15),
  address TEXT,
  role VARCHAR(10) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create PRODUCTS table
CREATE TABLE IF NOT EXISTS products (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  description TEXT,
  image_url TEXT,
  category VARCHAR(100),
  brand VARCHAR(100),
  stock INTEGER DEFAULT 0,
  discount INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create ORDERS table
CREATE TABLE IF NOT EXISTS orders (
  id BIGSERIAL PRIMARY KEY,
  order_number VARCHAR(50) UNIQUE NOT NULL,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  items JSONB NOT NULL,
  total NUMERIC(12, 2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes (only if they don't exist)
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);

-- Insert sample products (Electronics)
INSERT INTO products (name, price, description, image_url, category, brand, stock, discount) VALUES
('Smartphone Samsung Galaxy A73', 4500000, 'Smartphone flagship dengan prosesor Snapdragon 778G+, RAM 8GB, Storage 256GB', 'https://via.placeholder.com/300x300?text=Samsung+Galaxy+A73', 'Smartphone', 'Samsung', 50, 10),
('Laptop Asus VivoBook 15', 7999000, 'Laptop 15.6" dengan Intel Core i7, RAM 16GB, SSD 512GB, Win 11 Pro', 'https://via.placeholder.com/300x300?text=Asus+VivoBook+15', 'Laptop', 'ASUS', 30, 0),
('Headphone Sony WH-CH720', 1299000, 'Wireless headphone dengan noise cancellation dan battery 35 jam', 'https://via.placeholder.com/300x300?text=Sony+WH-CH720', 'Audio', 'Sony', 100, 15),
('Tablet Apple iPad 10th Gen', 5499000, 'Tablet 10.9" dengan chip A14 Bionic, display Liquid Retina, 128GB', 'https://via.placeholder.com/300x300?text=iPad+10th+Gen', 'Tablet', 'Apple', 25, 5),
('Smart Watch Garmin Epix', 3999000, 'Smartwatch AMOLED dengan GPS, water resistant, battery 11 hari', 'https://via.placeholder.com/300x300?text=Garmin+Epix', 'Wearable', 'Garmin', 40, 0),
('Camera Mirrorless Sony A6400', 10999000, 'Mirrorless camera dengan sensor 24.2MP, 4K video, fast autofocus', 'https://via.placeholder.com/300x300?text=Sony+A6400', 'Camera', 'Sony', 15, 8),
('Keyboard Mekanis Logitech Pro X', 2499000, 'Mechanical keyboard profesional dengan RGB lighting, wireless', 'https://via.placeholder.com/300x300?text=Logitech+Pro+X', 'Accessories', 'Logitech', 60, 12),
('Power Bank Anker 65W', 899000, 'Power bank 30000mAh dengan fast charging 65W, USB-C', 'https://via.placeholder.com/300x300?text=Anker+PowerBank+65W', 'Accessories', 'Anker', 150, 20),
('Speaker JBL Flip 6', 1599000, 'Portable speaker dengan waterproof IP67, bass boost, 12 jam battery', 'https://via.placeholder.com/300x300?text=JBL+Flip+6', 'Audio', 'JBL', 80, 0),
('Monitor LG UltraWide 34', 6999000, 'Monitor ultrawide 34" dengan 3440x1440 resolution, 60Hz, IPS panel', 'https://via.placeholder.com/300x300?text=LG+UltraWide+34', 'Monitor', 'LG', 20, 5),
('Router ASUS WiFi 6E', 3299000, 'WiFi 6E router dengan tri-band, mesh support, gaming optimized', 'https://via.placeholder.com/300x300?text=ASUS+WiFi+6E', 'Networking', 'ASUS', 35, 10),
('SSD Samsung 990 Pro 2TB', 2799000, 'NVMe SSD dengan read speed 7100MB/s, gaming performance', 'https://via.placeholder.com/300x300?text=Samsung+990+Pro+2TB', 'Storage', 'Samsung', 70, 0)
ON CONFLICT DO NOTHING;

-- Insert demo user (username: admin, password: 12345678)
INSERT INTO users (username, email, password, phone, address, role) VALUES
('admin', 'admin@tokoelektronik.com', '$2a$10$c8PaJP/y6Kzo94gpUYt8De3h2O9A9aIQxsjfhF5RiUjZzb0iMsa8S', '081234567890', 'Jl. Elektronik No. 123, Jakarta', 'admin')
ON CONFLICT (username) DO UPDATE SET password = '$2a$10$c8PaJP/y6Kzo94gpUYt8De3h2O9A9aIQxsjfhF5RiUjZzb0iMsa8S';
-- Password hash: $2a$10$c8PaJP/y6Kzo94gpUYt8De3h2O9A9aIQxsjfhF5RiUjZzb0iMsa8S for password '12345678'
