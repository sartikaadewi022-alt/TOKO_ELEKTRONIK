const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jwt-decode');
require('dotenv').config();

const supabase = require('./supabase');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5252;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this';

// Utility function to generate JWT
function generateJWT(userId, email, username) {
  const payload = {
    userId,
    email,
    username,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60 // 24 hours
  };
  return Buffer.from(JSON.stringify(payload)).toString('base64');
}

// Middleware to verify JWT
function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decoded = JSON.parse(Buffer.from(token, 'base64').toString());
    if (decoded.exp < Math.floor(Date.now() / 1000)) {
      return res.status(401).json({ error: 'Token expired' });
    }
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// Middleware to verify admin role
async function verifyAdmin(req, res, next) {
  try {
    if (!req.user || !req.user.userId) {
      return res.status(401).json({ error: 'No user in token' });
    }

    const { data: user, error } = await supabase
      .from('users')
      .select('role')
      .eq('id', req.user.userId)
      .single();

    if (error) {
      console.error('[ADMIN CHECK] Error fetching user:', error);
      return res.status(500).json({ error: 'Server error checking admin status' });
    }

    if (!user || user.role !== 'admin') {
      console.log(`[ADMIN CHECK] User ${req.user.userId} is not admin (role: ${user?.role})`);
      return res.status(403).json({ error: 'Admin access required' });
    }

    console.log(`[ADMIN CHECK] User ${req.user.userId} verified as admin`);
    next();
  } catch (error) {
    console.error('[ADMIN CHECK] Exception:', error);
    return res.status(500).json({ error: error.message });
  }
}

// ======================
// AUTHENTICATION ROUTES
// ======================

// DEBUG: Test endpoint
app.get('/api/test/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString(), port: PORT });
});

// DEBUG: Create admin user endpoint
app.post('/api/test/create-admin', async (req, res) => {
  try {
    console.log('Creating admin user...');
    const hashedPassword = await bcrypt.hash('12345678', 10);
    console.log('Password hashed:', hashedPassword);

    const { data, error } = await supabase
      .from('users')
      .upsert([
        {
          username: 'admin',
          email: 'admin@tokoelektronik.com',
          password: hashedPassword,
          phone: '081234567890',
          address: 'Jl. Elektronik No. 123, Jakarta',
          role: 'admin'
        }
      ], { onConflict: 'username' })
      .select();

    if (error) {
      console.error('Upsert error:', error);
      return res.status(400).json({ error: error.message, details: error });
    }

    console.log('Admin created:', data);
    res.json({ success: true, message: 'Admin user created/updated', user: data[0], passwordHash: hashedPassword });
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// DEBUG: Update admin password with specific hash
app.post('/api/test/update-admin-password', async (req, res) => {
  try {
    const { passwordHash } = req.body;

    if (!passwordHash) {
      return res.status(400).json({ error: 'passwordHash is required' });
    }

    console.log('Updating admin password with hash:', passwordHash.substring(0, 20) + '...');

    const { data, error } = await supabase
      .from('users')
      .update({ password: passwordHash })
      .eq('username', 'admin')
      .select();

    if (error) {
      console.error('Update error:', error);
      return res.status(400).json({ error: error.message });
    }

    console.log('Admin password updated successfully');
    res.json({ 
      success: true, 
      message: 'Admin password updated successfully',
      user: data[0],
      passwordHash: passwordHash
    });
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// DEBUG: Get all users endpoint
app.get('/api/test/users', async (req, res) => {
  try {
    const { data, error } = await supabase.from('users').select('*');
    if (error) {
      return res.status(400).json({ error: error.message });
    }
    res.json({ count: data.length, users: data.map(u => ({ ...u, password: '***' })) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DEBUG: Check specific user
app.get('/api/test/user/:username', async (req, res) => {
  try {
    const { username } = req.params;
    const { data, error } = await supabase.from('users').select('*').eq('username', username).single();
    if (error) {
      return res.status(404).json({ error: error.message });
    }
    res.json({ user: { ...data, password: '***' } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DEBUG: Test login endpoint with detailed logging
app.post('/api/test/login-debug', async (req, res) => {
  try {
    const { username, password } = req.body;
    console.log(`\n[LOGIN DEBUG] Attempting login for: ${username}`);
    console.log(`[LOGIN DEBUG] Timestamp: ${new Date().toISOString()}`);

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    // Find user
    console.log(`[LOGIN DEBUG] Querying database for user: ${username}`);
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('username', username)
      .single();

    console.log(`[LOGIN DEBUG] Query result - Error: ${error ? error.message : 'null'}, User found: ${user ? 'yes' : 'no'}`);

    if (error || !user) {
      console.log(`[LOGIN DEBUG] Failed: User not found`);
      return res.status(401).json({ error: 'User not found', details: error?.message });
    }

    console.log(`[LOGIN DEBUG] User found: ${user.username}`);
    console.log(`[LOGIN DEBUG] Password hash in DB: ${user.password.substring(0, 20)}...`);
    console.log(`[LOGIN DEBUG] Testing password match with bcrypt...`);

    // Verify password
    const passwordMatch = await bcrypt.compare(password, user.password);
    console.log(`[LOGIN DEBUG] Password match result: ${passwordMatch}`);

    if (!passwordMatch) {
      console.log(`[LOGIN DEBUG] Failed: Password doesn't match`);
      return res.status(401).json({ error: 'Password incorrect' });
    }

    console.log(`[LOGIN DEBUG] Success! Generating token...`);
    const token = generateJWT(user.id, user.email, user.username);

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        phone: user.phone,
        address: user.address,
        role: user.role
      },
      token
    });
  } catch (error) {
    console.error('[LOGIN DEBUG] Exception:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// DEBUG: Check admin status
app.get('/api/test/check-admin', verifyToken, async (req, res) => {
  try {
    console.log('\n[ADMIN CHECK DEBUG] Token:', req.user);
    const { data: user, error } = await supabase
      .from('users')
      .select('id, username, role')
      .eq('id', req.user.userId)
      .single();

    if (error || !user) {
      console.log('[ADMIN CHECK DEBUG] User not found');
      return res.status(404).json({ error: 'User not found' });
    }

    console.log('[ADMIN CHECK DEBUG] User:', user);

    res.json({
      user,
      isAdmin: user.role === 'admin',
      message: user.role === 'admin' ? 'User is admin' : 'User is not admin'
    });
  } catch (error) {
    console.error('[ADMIN CHECK DEBUG] Exception:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Register
app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password, phone = '', address = '' } = req.body;

    // Validation
    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Username, email, and password are required' });
    }

    // Check if user exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .or(`username.eq.${username},email.eq.${email}`)
      .single();

    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const { data: newUser, error } = await supabase
      .from('users')
      .insert([
        {
          username,
          email,
          password: hashedPassword,
          phone,
          address,
          role: 'user'
        }
      ])
      .select();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    const token = generateJWT(newUser[0].id, email, username);

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: newUser[0].id,
        username: newUser[0].username,
        email: newUser[0].email
      },
      token
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    // Find user
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('username', username)
      .single();

    if (error || !user) {
      console.log(`[LOGIN] User not found: ${username}, Error: ${error?.message}`);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    console.log(`[LOGIN] User found: ${user.username}`);
    // Verify password
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateJWT(user.id, user.email, user.username);

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        phone: user.phone,
        address: user.address,
        role: user.role
      },
      token
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ======================
// PRODUCT ROUTES
// ======================

// Get all products
app.get('/api/products', async (req, res) => {
  try {
    const { category, search, sortBy = 'name' } = req.query;

    let query = supabase.from('products').select('*');

    if (category) {
      query = query.eq('category', category);
    }

    if (search) {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
    }

    const sortMap = {
      'name': 'name.asc',
      'price-low': 'price.asc',
      'price-high': 'price.desc',
      'newest': 'created_at.desc'
    };

    if (sortMap[sortBy]) {
      query = query.order(sortMap[sortBy].split('.')[0], { ascending: sortMap[sortBy].includes('asc') });
    }

    const { data: products, error } = await query;

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({ products });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get product by ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data: product, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ product });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get product categories
app.get('/api/products-categories', async (req, res) => {
  try {
    const { data: products, error } = await supabase
      .from('products')
      .select('category');

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    const categories = [...new Set(products.map(p => p.category))];
    res.json({ categories });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ======================
// ORDER ROUTES
// ======================

// Create order
app.post('/api/orders', verifyToken, async (req, res) => {
  try {
    const { items, total } = req.body;
    const userId = req.user.userId;

    if (!items || !total) {
      return res.status(400).json({ error: 'Items and total are required' });
    }

    const orderNumber = `ORD-${Date.now()}`;

    const { data: newOrder, error } = await supabase
      .from('orders')
      .insert([{
        user_id: userId,
        order_number: orderNumber,
        items: items,
        total: total,
        status: 'pending'
      }])
      .select();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.status(201).json({
      message: 'Order created successfully',
      order: newOrder[0]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user orders
app.get('/api/orders', verifyToken, async (req, res) => {
  try {
    const userId = req.user.userId;

    const { data: orders, error } = await supabase
      .from('orders')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({ orders });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get order by ID
app.get('/api/orders/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const { data: order, error } = await supabase
      .from('orders')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (error || !order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ order });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update order status
app.put('/api/orders/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const userId = req.user.userId;

    const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const { data: order, error: fetchError } = await supabase
      .from('orders')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (fetchError || !order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const { data: updatedOrder, error: updateError } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', id)
      .select();

    if (updateError) {
      return res.status(400).json({ error: updateError.message });
    }

    res.json({
      message: 'Order updated successfully',
      order: updatedOrder[0]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ======================
// USER ROUTES
// ======================

// Get user profile
app.get('/api/users/profile', verifyToken, async (req, res) => {
  try {
    const userId = req.user.userId;

    const { data: user, error } = await supabase
      .from('users')
      .select('id, username, email, phone, address, role, created_at')
      .eq('id', userId)
      .single();

    if (error || !user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update user profile
app.put('/api/users/profile', verifyToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const { phone, address } = req.body;

    const { data: updatedUser, error } = await supabase
      .from('users')
      .update({
        phone: phone || undefined,
        address: address || undefined
      })
      .eq('id', userId)
      .select('id, username, email, phone, address, role');

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({
      message: 'Profile updated successfully',
      user: updatedUser[0]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ======================
// ADMIN ROUTES
// ======================

// Create product (Admin only)
app.post('/api/admin/products', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { name, price, description, image_url, category, brand, stock, discount } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ error: 'Name, price, and category are required' });
    }

    console.log('[CREATE PRODUCT] Admin user creating product:', name);

    const { data: newProduct, error } = await supabase
      .from('products')
      .insert([{
        name,
        price: parseFloat(price),
        description: description || '',
        image_url: image_url || '',
        category,
        brand: brand || '',
        stock: parseInt(stock) || 0,
        discount: parseInt(discount) || 0
      }])
      .select();

    if (error) {
      console.error('[CREATE PRODUCT] Error:', error);
      return res.status(400).json({ error: error.message });
    }

    console.log('[CREATE PRODUCT] Product created successfully:', newProduct[0]?.id);

    res.status(201).json({
      message: 'Product created successfully',
      product: newProduct[0]
    });
  } catch (error) {
    console.error('[CREATE PRODUCT] Exception:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update product (Admin only)
app.put('/api/admin/products/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, description, image_url, category, brand, stock, discount } = req.body;

    console.log('[UPDATE PRODUCT] Admin updating product ID:', id);

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (price !== undefined) updateData.price = parseFloat(price);
    if (description !== undefined) updateData.description = description;
    if (image_url !== undefined) updateData.image_url = image_url;
    if (category !== undefined) updateData.category = category;
    if (brand !== undefined) updateData.brand = brand;
    if (stock !== undefined) updateData.stock = parseInt(stock);
    if (discount !== undefined) updateData.discount = parseInt(discount);

    const { data: updatedProduct, error } = await supabase
      .from('products')
      .update(updateData)
      .eq('id', id)
      .select();

    if (error) {
      console.error('[UPDATE PRODUCT] Error:', error);
      return res.status(400).json({ error: error.message });
    }

    if (!updatedProduct || updatedProduct.length === 0) {
      console.warn('[UPDATE PRODUCT] Product not found:', id);
      return res.status(404).json({ error: 'Product not found' });
    }

    console.log('[UPDATE PRODUCT] Product updated successfully');

    res.json({
      message: 'Product updated successfully',
      product: updatedProduct[0]
    });
  } catch (error) {
    console.error('[UPDATE PRODUCT] Exception:', error);
    res.status(500).json({ error: error.message });
  }
});

// Delete product (Admin only)
app.delete('/api/admin/products/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    console.log('[DELETE PRODUCT] Admin deleting product ID:', id);

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('[DELETE PRODUCT] Error:', error);
      return res.status(400).json({ error: error.message });
    }

    console.log('[DELETE PRODUCT] Product deleted successfully');

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('[DELETE PRODUCT] Exception:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get all orders (Admin only)
app.get('/api/admin/orders', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { data: orders, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({ orders });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update order status (Admin only)
app.put('/api/admin/orders/:id/status', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const { data: updatedOrder, error } = await supabase
      .from('orders')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    if (!updatedOrder || updatedOrder.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({
      message: 'Order status updated successfully',
      order: updatedOrder[0]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all users (Admin only)
app.get('/api/admin/users', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { data: users, error } = await supabase
      .from('users')
      .select('id, username, email, phone, address, role, created_at')
      .order('created_at', { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({ users });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete user (Admin only)
app.delete('/api/admin/users/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { data: user } = await supabase
      .from('users')
      .select('role')
      .eq('id', id)
      .single();

    if (user && user.role === 'admin') {
      return res.status(403).json({ error: 'Cannot delete admin users' });
    }

    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', id);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
  console.log('📦 Supabase connected');
});
