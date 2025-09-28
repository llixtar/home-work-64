import mongoose from 'mongoose';

export async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri) {
    throw new Error('MONGODB_URI не задано у .env');
  }

  mongoose.connection.on('connected', () => {
    console.log('MongoDB підключено');
  });

  mongoose.connection.on('error', (err) => {
    console.error('Помилка MongoDB:', err.message);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB відключено');
  });

  await mongoose.connect(uri);
}
