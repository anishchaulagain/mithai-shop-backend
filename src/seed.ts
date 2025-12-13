import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

dotenv.config();

// Define schemas inline to avoid import issues
const adminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true },
  image: { type: String, default: '' },
  category: { type: String, required: true },
  isAvailable: { type: Boolean, default: true },
  unit: { type: String, default: 'per kg' },
  minQuantity: { type: Number, default: 1 },
}, { timestamps: true });

const Admin = mongoose.models.Admin || mongoose.model('Admin', adminSchema);
const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI as string);
    console.log('MongoDB Connected for seeding...');

    // Clear existing data
    await Admin.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing data');

    // Hash password manually
    const hashedPassword = await bcrypt.hash('admin123', 10);

    // Create default admin
    const admin = await Admin.create({
      username: 'admin',
      email: 'admin@mithaishop.com',
      password: hashedPassword,
    });
    console.log('Default admin created:', admin.username);

    // Create sample products
    const products = [
      {
        name: 'Laddu',
        description: 'Traditional round-shaped sweet made with gram flour, ghee, and sugar. A festive favorite loved by all ages.',
        price: 450,
        category: 'Traditional',
        isAvailable: true,
        unit: 'per kg',
        minQuantity: 0.5,
      },
      {
        name: 'Jalebi',
        description: 'Crispy, spiral-shaped sweet soaked in saffron-flavored sugar syrup. Best served hot and fresh.',
        price: 350,
        category: 'Traditional',
        isAvailable: true,
        unit: 'per kg',
        minQuantity: 0.5,
      },
      {
        name: 'Gulab Jamun',
        description: 'Soft, deep-fried milk solid dumplings soaked in rose-flavored sugar syrup. Melt-in-your-mouth delicious.',
        price: 500,
        category: 'Milk-Based',
        isAvailable: true,
        unit: 'per kg',
        minQuantity: 0.5,
      },
      {
        name: 'Barfi',
        description: 'Dense milk-based sweet available in various flavors. Smooth texture with a rich, creamy taste.',
        price: 550,
        category: 'Milk-Based',
        isAvailable: true,
        unit: 'per kg',
        minQuantity: 0.5,
      },
      {
        name: 'Rasgulla',
        description: 'Soft, spongy cottage cheese balls in light sugar syrup. A Bengali delicacy known for its unique texture.',
        price: 480,
        category: 'Milk-Based',
        isAvailable: true,
        unit: 'per kg',
        minQuantity: 0.5,
      },
      {
        name: 'Kaju Katli',
        description: 'Premium diamond-shaped cashew fudge with silver foil topping. An elegant sweet for special occasions.',
        price: 900,
        category: 'Dry Sweets',
        isAvailable: true,
        unit: 'per kg',
        minQuantity: 0.25,
      },
      {
        name: 'Peda',
        description: 'Traditional milk-based sweet flavored with cardamom. Dense and flavorful with a melt-in-mouth texture.',
        price: 500,
        category: 'Milk-Based',
        isAvailable: true,
        unit: 'per kg',
        minQuantity: 0.5,
      },
      {
        name: 'Soan Papdi',
        description: 'Flaky, crispy sweet with a melt-in-mouth texture. Flavored with cardamom and garnished with pistachios.',
        price: 400,
        category: 'Dry Sweets',
        isAvailable: true,
        unit: 'per box',
        minQuantity: 1,
      },
      {
        name: 'Imarti',
        description: 'Flower-shaped crispy sweet made from urad dal, deep-fried and soaked in sugar syrup.',
        price: 380,
        category: 'Traditional',
        isAvailable: false,
        unit: 'per kg',
        minQuantity: 0.5,
      },
      {
        name: 'Mysore Pak',
        description: 'Rich, ghee-based sweet from Karnataka. Dense and buttery with a unique grainy texture.',
        price: 600,
        category: 'Special',
        isAvailable: true,
        unit: 'per kg',
        minQuantity: 0.5,
      },
    ];

    await Product.insertMany(products);
    console.log(`${products.length} products created`);

    console.log('\n✅ Seeding completed successfully!');
    console.log('\n📝 Admin credentials:');
    console.log('   Username: admin');
    console.log('   Password: admin123');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();
