const mongoose = require('mongoose');
const MONGODB_URI = 'mongodb://127.0.0.1:27017/gopalpickles';

async function checkIndexes() {
  try {
    await mongoose.connect(MONGODB_URI);
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    console.log('Collections:', collections.map(c => c.name));
    
    if (collections.find(c => c.name === 'products')) {
      const indexes = await db.collection('products').indexes();
      console.log('Indexes for products:', JSON.stringify(indexes, null, 2));
    } else {
      console.log('Products collection not found.');
    }
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await mongoose.disconnect();
  }
}

checkIndexes();
