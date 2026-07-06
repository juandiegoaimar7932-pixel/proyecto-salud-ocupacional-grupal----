const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');
    
    // Get the collection
    const collection = mongoose.connection.collection('trabajadors');
    
    // Drop the dni_1 index
    try {
      await collection.dropIndex('dni_1');
      console.log('✅ Índice dni_1 eliminado');
    } catch (error) {
      console.log('ℹ️  Índice dni_1 no existe o ya fue eliminado');
    }
    
    // Also drop email index if exists
    try {
      await collection.dropIndex('email_1');
      console.log('✅ Índice email_1 eliminado');
    } catch (error) {
      console.log('ℹ️  Índice email_1 no existe o ya fue eliminado');
    }
    
    console.log('✅ Índices eliminados correctamente');
    process.exit(0);
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

connectDB();
