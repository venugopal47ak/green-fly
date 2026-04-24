require('dotenv').config();

const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const cloudinary = require('./config/cloudinary');
const upload = require('./middleware/multer');
const Razorpay = require('razorpay');
const { sendOrderConfirmation } = require('./utils/mailer');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/gopalpickles';
const JWT_SECRET = process.env.JWT_SECRET || 'secret';

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB models
const productSchema = new mongoose.Schema({
  id: String,
  slug: String,
  title: String,
  category: String,
  price: Number,
  originalPrice: Number,
  rating: Number,
  reviews: Number,
  badge: String,
  tag: String,
  spicyLevel: String,
  ingredients: [String],
  description: String,
  details: String,
  sizes: [{ label: String, price: Number }],
  images: [String],
});

const orderSchema = new mongoose.Schema({
  id: String,
  customer: String,
  customerEmail: String,
  customerPhone: String,
  total: Number,
  status: String, // Order status: Pending, Shipped, Delivered, etc.
  paymentMethod: { type: String, default: 'Online' },
  paymentStatus: { type: String, default: 'Pending' },
  placedAt: String,
  deliveryAddress: {
    addressLine: String,
    city: String,
    state: String,
    pincode: String,
    country: String,
  },
  items: [
    {
      productId: String,
      title: String,
      image: String,
      sizeLabel: String,
      unitPrice: Number,
      quantity: Number,
    },
  ],
});

const userSchema = new mongoose.Schema(
  {
    id: String,
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: String,
    avatar: String,
    coverImage: String,
  },
  { timestamps: true },
);

const Product = mongoose.model('Product', productSchema);
const Order = mongoose.model('Order', orderSchema);
const User = mongoose.model('User', userSchema);

// Admin middleware to verify admin/superadmin role
const verifyAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: 'Authorization required' });
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    if (!['admin', 'superadmin'].includes(decoded.role)) {
      return res.status(403).json({ message: 'Admin access required' });
    }
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

const verifySuperAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: 'Authorization required' });
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.role !== 'superadmin') {
      return res.status(403).json({ message: 'Super admin access required' });
    }
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

const sampleProducts = [
  {
    id: 'organic-1',
    slug: 'wildflower-forest-honey',
    title: 'Wildflower Forest Honey',
    category: 'Honey & Sweeteners',
    price: 12,
    originalPrice: 15,
    rating: 4.9,
    reviews: 342,
    badge: 'RAW & PURE',
    tag: 'bestseller',
    spicyLevel: 'None',
    ingredients: ['100% Raw Forest Honey'],
    description: 'Unfiltered, cold-extracted amber honey sourced from the deep forests. Retains all natural enzymes and pollen.',
    details: 'Our wild honey is harvested using sustainable methods that protect the bees. It has a complex, floral flavor profile that changes with the seasons.',
    sizes: [
      { label: '250g', price: 12 },
      { label: '500g', price: 22 },
      { label: '1kg', price: 40 },
    ],
    images: ['https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80'],
  },
  {
    id: 'organic-2',
    slug: 'vedic-bilona-ghee',
    title: 'Vedic Bilona A2 Ghee',
    category: 'Oils & Ghee',
    price: 28,
    originalPrice: 35,
    rating: 5.0,
    reviews: 211,
    badge: 'HAND-CHURNED',
    tag: 'premium',
    spicyLevel: 'None',
    ingredients: ['A2 Desi Cow Milk Fat'],
    description: 'Hand-churned Vedic Bilona Ghee made from the curd of A2 milk. Slow-cooked over firewood for authentic aroma.',
    details: 'Rich in fat-soluble vitamins and CLA, our ghee is lactose-free and shelf-stable. Perfect for high-heat cooking or as a finishing touch on warm meals.',
    sizes: [
      { label: '500ml', price: 28 },
      { label: '1L', price: 52 },
    ],
    images: ['https://images.unsplash.com/photo-1589927986089-35812388d1f4?auto=format&fit=crop&w=800&q=80'],
  },
];

const sampleOrders = [
  {
    id: 'ORD-1048',
    customer: 'Mia Carter',
    customerEmail: 'mia.carter@example.com',
    customerPhone: '+91 98765 43210',
    total: 86,
    status: 'Pending',
    placedAt: '2026-04-13',
    deliveryAddress: {
      addressLine: '123 Marine Drive, Apartment 4B',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400020',
      country: 'India',
    },
    items: [
      {
        productId: 'pickle-2',
        title: 'Royal Garlic Pickle',
        sizeLabel: '250g',
        unitPrice: 22,
        quantity: 1,
      },
      {
        productId: 'pickle-5',
        title: 'Festival Pickle Combo',
        sizeLabel: '500g Set',
        unitPrice: 52,
        quantity: 1,
      },
    ],
  },
  {
    id: 'ORD-1047',
    customer: 'Rohan Patel',
    customerEmail: 'rohan.patel@example.com',
    customerPhone: '+91 98111 22334',
    total: 54,
    status: 'Shipped',
    placedAt: '2026-04-12',
    deliveryAddress: {
      addressLine: '19 Lake View Street',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560034',
      country: 'India',
    },
    items: [
      {
        productId: 'pickle-4',
        title: "Grandma's Mixed Pickle",
        sizeLabel: '250g',
        unitPrice: 26,
        quantity: 2,
      },
    ],
  },
  {
    id: 'ORD-1046',
    customer: 'Sofia Nguyen',
    customerEmail: 'sofia.nguyen@example.com',
    customerPhone: '+91 99000 44556',
    total: 29,
    status: 'Delivered',
    placedAt: '2026-04-10',
    deliveryAddress: {
      addressLine: '44 Residency Road',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600002',
      country: 'India',
    },
    items: [
      {
        productId: 'pickle-6',
        title: 'Kachha Mango Reserve',
        sizeLabel: '250g',
        unitPrice: 29,
        quantity: 1,
      },
    ],
  },
];

const sampleUsers = [
  {
    id: 'user-1',
    name: 'Elena Morris',
    email: 'user@gopalpickels.com',
    password: bcrypt.hashSync('password', 10),
    role: 'user',
  },
  {
    id: 'admin-1',
    name: 'Daniel Reed',
    email: 'admin@gopalpickels.com',
    password: bcrypt.hashSync('password', 10),
    role: 'admin',
  },
  {
    id: 'super-admin-1',
    name: 'Priya Shah',
    email: 'super@gopalpickels.com',
    password: bcrypt.hashSync('password', 10),
    role: 'superadmin',
  },
];

app.get('/api/products', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

app.get('/api/products/:slug', async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug });
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

// Admin Route: Create Product with Cloudinary Upload
app.post('/api/products', verifyAdmin, upload.array('images', 5), async (req, res) => {
  try {
    console.log('--- POST /api/products ---');
    console.log('User Role:', req.user.role);
    console.log('Body:', req.body);
    console.log('Files count:', req.files?.length || 0);

    const { title, category, price, originalPrice, rating, reviews, badge, tag, spicyLevel, ingredients, description, details, sizes } = req.body;
    
    if (!title) {
       return res.status(400).json({ message: 'Title is required' });
    }

    let imageUrls = [];
    if (req.files && req.files.length > 0) {
      try {
        for (const file of req.files) {
          const result = await new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream({ folder: 'products' }, (error, result) => {
              if (error) reject(error);
              else resolve(result);
            });
            uploadStream.end(file.buffer);
          });
          imageUrls.push(result.secure_url);
        }
      } catch (uploadError) {
        console.error('Cloudinary upload error details:', uploadError);
        return res.status(500).json({ 
          message: 'Image upload failed', 
          error: uploadError.message,
          details: uploadError
        });
      }
    }

    // Default image if none provided
    if (imageUrls.length === 0) {
      if (req.body.imageUrl) {
        imageUrls = [req.body.imageUrl];
      } else {
        imageUrls = ['https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80'];
      }
    }

    const nextId = `prod-${Date.now()}`;
    const nextSlug = title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    const newProduct = new Product({
      id: nextId,
      slug: nextSlug,
      title,
      category,
      price: Number(price) || 0,
      originalPrice: Number(originalPrice) || 0,
      rating: Number(rating) || 4.5,
      reviews: Number(reviews) || 0,
      badge: badge || 'NEW',
      tag: tag || 'new',
      spicyLevel: spicyLevel || 'Medium',
      ingredients: typeof ingredients === 'string' ? ingredients.split(',').map(i => i.trim()).filter(Boolean) : (Array.isArray(ingredients) ? ingredients : []),
      description,
      details,
      sizes: typeof sizes === 'string' ? JSON.parse(sizes) : (Array.isArray(sizes) ? sizes : []),
      images: imageUrls,
    });

    await newProduct.save();
    console.log(`Product created successfully: ${newProduct.id}`);
    res.status(201).json(newProduct);
  } catch (error) {
    console.error('Full Database Save Error:', error);
    res.status(500).json({ 
      message: 'Product creation failed at database save', 
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
      validationErrors: error.errors 
    });
  }
});

app.put('/api/products/:id', verifyAdmin, upload.array('images', 5), async (req, res) => {
  try {
    const { title, category, price, originalPrice, rating, reviews, badge, tag, spicyLevel, ingredients, description, details, sizes, imageUrl } = req.body;
    
    let imageUrls = [];
    if (req.files && req.files.length > 0) {
      try {
        for (const file of req.files) {
          const result = await new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream({ folder: 'products' }, (error, result) => {
              if (error) reject(error);
              else resolve(result);
            });
            uploadStream.end(file.buffer);
          });
          imageUrls.push(result.secure_url);
        }
      } catch (uploadError) {
        console.error('Cloudinary update upload error:', uploadError);
        return res.status(500).json({ message: 'Image upload failed', error: uploadError.message });
      }
    }

    const updates = {
      title,
      category,
      price: price ? Number(price) : undefined,
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      rating: rating ? Number(rating) : undefined,
      reviews: reviews ? Number(reviews) : undefined,
      badge,
      tag,
      spicyLevel,
      ingredients: Array.isArray(ingredients) ? ingredients : (ingredients?.split(',').map(i => i.trim()).filter(Boolean) || []),
      description,
      details,
      sizes: typeof sizes === 'string' ? JSON.parse(sizes) : sizes,
    };

    if (imageUrls.length > 0) {
      updates.images = imageUrls;
    } else if (imageUrl) {
      updates.images = [imageUrl];
    } else if (req.body.images) {
      const imagesField = req.body.images;
      updates.images = Array.isArray(imagesField) ? imagesField : [imagesField].filter(Boolean);
    }

    if (title) {
      updates.slug = title.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
    }

    const updatedProduct = await Product.findOneAndUpdate({ id: req.params.id }, updates, { new: true });
    if (!updatedProduct) return res.status(404).json({ message: 'Product not found' });
    
    res.json(updatedProduct);
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ message: 'Update failed', error: error.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    const deletedProduct = await Product.findOneAndDelete({ id: req.params.id });
    if (!deletedProduct) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Delete failed', error: error.message });
  }
});

app.get('/api/orders', verifyAdmin, async (req, res) => {
  const orders = await Order.find().sort({ placedAt: -1 });
  res.json(orders);
});

// COD: Place Order
app.post('/api/orders/cod', async (req, res) => {
  try {
    const { customerData, cartItems, total } = req.body;

    const newOrder = new Order({
      id: `ORD-${Date.now()}`,
      customer: customerData.fullName,
      customerEmail: customerData.email,
      customerPhone: customerData.phone,
      total: total,
      status: 'Pending',
      paymentMethod: 'Cash on Delivery',
      paymentStatus: 'Pending',
      placedAt: new Date().toISOString().split('T')[0],
      deliveryAddress: {
        addressLine: customerData.address,
        city: customerData.city,
        state: customerData.state,
        pincode: customerData.pincode,
        country: customerData.country,
      },
      items: cartItems.map(item => ({
        productId: item.productId || item.id,
        title: item.title,
        image: item.image,
        sizeLabel: item.selectedSize.label,
        unitPrice: item.selectedSize.price,
        quantity: item.quantity,
      })),
    });

    await newOrder.save();
    
    // Send email confirmation
    try {
       await sendOrderConfirmation(newOrder, customerData);
    } catch (emailErr) {
       console.error('Email confirmation failed:', emailErr);
    }

    res.json({ message: 'COD order placed successfully', orderId: newOrder.id });
  } catch (error) {
    console.error('COD order creation failed:', error);
    res.status(500).json({ message: 'Failed to place COD order', error: error.message });
  }
});

// Update Order Status
app.patch('/api/orders/:id/status', verifyAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findOneAndUpdate(
      { id: req.params.id },
      { status },
      { new: true }
    );
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    res.json({ message: 'Order status updated', order });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update order status', error: error.message });
  }
});

// Razorpay: Create Order
app.post('/api/payments/create-order', async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt } = req.body;
    console.log('--- Razorpay Order Creation ---');
    console.log(`Amount: ${amount}, Currency: ${currency}, Receipt: ${receipt}`);

    const options = {
      amount: Math.round(amount * 100), // Ensure amount is integer paise
      currency,
      receipt,
    };

    const order = await razorpay.orders.create(options);
    console.log('Order created successfully:', order.id);
    res.json(order);
  } catch (error) {
    console.error('Razorpay order creation failed:', error);
    res.status(500).json({ message: 'Razorpay order creation failed', error: error.message });
  }
});

// Razorpay: Verify Payment and Create Final Order
app.post('/api/payments/verify', async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      customerData,
      cartItems,
      total,
    } = req.body;

    console.log('--- Razorpay Payment Verification ---');
    console.log(`Order ID: ${razorpay_order_id}`);
    console.log(`Payment ID: ${razorpay_payment_id}`);

    const crypto = require('crypto');
    const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
    hmac.update(razorpay_order_id + '|' + razorpay_payment_id);
    const generated_signature = hmac.digest('hex');

    if (generated_signature === razorpay_signature) {
      console.log('Signature verified successfully');
      // Payment verified, save order to DB
      const newOrder = new Order({
        id: `ORD-${Date.now()}`,
        customer: customerData.fullName,
        customerEmail: customerData.email,
        customerPhone: customerData.phone,
        total: total,
        status: 'Pending',
        paymentMethod: 'Online',
        paymentStatus: 'Paid',
        placedAt: new Date().toISOString().split('T')[0],
        deliveryAddress: {
          addressLine: customerData.address,
          city: customerData.city,
          state: customerData.state,
          pincode: customerData.pincode,
          country: customerData.country,
        },
        items: cartItems.map(item => ({
          productId: item.id || item.productId,
          title: item.title,
          image: item.image,
          sizeLabel: item.selectedSize.label,
          unitPrice: item.selectedSize.price,
          quantity: item.quantity,
        })),
      });

      await newOrder.save();
      console.log('Order saved to Database:', newOrder.id);

      // Send email confirmation
      try {
        await sendOrderConfirmation(newOrder, customerData);
      } catch (emailErr) {
        console.error('Email confirmation failed:', emailErr);
      }

      res.json({ message: 'Payment verified and order created', orderId: newOrder.id });
    } else {
      console.error('Signature mismatch:');
      console.error('Generated:', generated_signature);
      console.error('Received:', razorpay_signature);
      res.status(400).json({ message: 'Invalid payment signature' });
    }
  } catch (error) {
    console.error('Payment verification failed error:', error);
    res.status(500).json({ message: 'Payment verification failed', error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && bcrypt.compareSync(password, user.password)) {
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

app.post('/api/auth/register', upload.fields([
  { name: 'avatar', maxCount: 1 },
  { name: 'coverImage', maxCount: 1 }
]), async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    let avatarUrl = '';
    let coverImageUrl = '';

    // Upload avatar if exists
    if (req.files && req.files.avatar) {
      const avatarFile = req.files.avatar[0];
      const result = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream({ folder: 'profiles' }, (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }).end(avatarFile.buffer);
      });
      avatarUrl = result.secure_url;
    }

    // Upload cover image if exists
    if (req.files && req.files.coverImage) {
      const coverFile = req.files.coverImage[0];
      const result = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream({ folder: 'provider_covers' }, (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }).end(coverFile.buffer);
      });
      coverImageUrl = result.secure_url;
    }

    const newUser = new User({
      id: `user-${Date.now()}`,
      name,
      email,
      password: bcrypt.hashSync(password, 10),
      role: 'user',
      avatar: avatarUrl,
      coverImage: coverImageUrl,
    });

    await newUser.save();
    res.json({ 
      message: 'User registered', 
      user: { 
        id: newUser.id, 
        name: newUser.name, 
        email: newUser.email, 
        role: newUser.role,
        avatar: newUser.avatar,
        coverImage: newUser.coverImage
      } 
    });
  } catch (error) {
    res.status(500).json({ message: 'Registration failed', error: error.message });
  }
});

app.post('/api/seed', async (req, res) => {
  try {
    const productCount = await Product.countDocuments();
    const orderCount = await Order.countDocuments();
    const userCount = await User.countDocuments();

    if (productCount === 0) await Product.insertMany(sampleProducts);
    if (orderCount === 0) await Order.insertMany(sampleOrders);
    if (userCount === 0) await User.insertMany(sampleUsers);

    res.json({ message: 'Seed completed', productCount, orderCount, userCount });
  } catch (error) {
    res.status(500).json({ message: 'Seed failed', error: error.message });
  }
});


// Admin routes
app.get('/api/admin/orders', verifyAdmin, async (req, res) => {
  try {
    const orders = await Order.find().sort({ placedAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch orders', error: error.message });
  }
});

app.get('/api/admin/admins', verifySuperAdmin, async (req, res) => {
  try {
    const admins = await User.find({ role: { $in: ['admin', 'superadmin'] } }).select('-password');
    res.json(admins);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch admins', error: error.message });
  }
});

app.post('/api/admin/admins', verifySuperAdmin, async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const existingAdmin = await User.findOne({ email });
    if (existingAdmin) {
      return res.status(409).json({ message: 'Email already exists' });
    }

    const newAdmin = new User({
      id: `admin-${Date.now()}`,
      name,
      email,
      password: bcrypt.hashSync(password, 10),
      role: 'admin',
    });

    await newAdmin.save();
    res.json({ message: 'Admin added successfully', admin: { id: newAdmin.id, name: newAdmin.name, email: newAdmin.email, role: newAdmin.role } });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add admin', error: error.message });
  }
});

app.put('/api/admin/admins/:id', verifySuperAdmin, async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }

    const admin = await User.findOne({ id: req.params.id });
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    const existingUser = await User.findOne({
      email,
      id: { $ne: req.params.id },
    });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already exists' });
    }

    admin.name = name;
    admin.email = email;
    if (password) {
      admin.password = bcrypt.hashSync(password, 10);
    }

    await admin.save();

    res.json({
      message: 'Admin updated successfully',
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        createdAt: admin.createdAt,
        updatedAt: admin.updatedAt,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update admin', error: error.message });
  }
});

app.delete('/api/admin/admins/:id', verifySuperAdmin, async (req, res) => {
  try {
    const admin = await User.findOne({ id: req.params.id });
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }
    if (admin.role !== 'admin') {
      return res.status(400).json({ message: 'Can only delete admin users' });
    }

    await User.deleteOne({ id: req.params.id });
    res.json({ message: 'Admin deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete admin', error: error.message });
  }
});

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
}

startServer();
