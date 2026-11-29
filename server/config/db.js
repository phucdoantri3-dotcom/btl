
import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const uri =
      process.env.MONGO_URI ||
      process.env.MONGODB_URI;

    if (!uri) {
      throw new Error(
        'Không tìm thấy MONGO_URI hoặc MONGODB_URI trong file .env'
      );
    }

    const conn = await mongoose.connect(uri);

    console.log('================================');
    console.log('MongoDB kết nối thành công!');
    console.log('Host:', conn.connection.host);
    console.log('Database:', conn.connection.name);
    console.log('================================');

    return conn;
  } catch (error) {
    console.error('LỖI KẾT NỐI MONGODB:', error.message);
    throw error;
  }
};

export default connectDB;
