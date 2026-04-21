require('dotenv').config();
const { randomUUID } = require('crypto');
const connectDB = require('./config/db');
const Room = require('./models/Room');

const sampleRooms = [
  {
    _id: randomUUID(),
    type: 'Deluxe Room',
    price: 180,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
    description: 'A spacious deluxe room with premium amenities and a city view.',
  },
  {
    _id: randomUUID(),
    type: 'Standard Room',
    price: 100,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    description: 'A comfortable standard room perfect for short stays and business trips.',
  },
  {
    _id: randomUUID(),
    type: 'Suite Room',
    price: 280,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1582719478185-2b8f9f1a6f55?auto=format&fit=crop&w=1200&q=80',
    description: 'An elegant suite room with extra space, lounge area, and luxury finishes.',
  },
];

const seedRooms = async () => {
  try {
    await connectDB();
    await Room.deleteMany();
    await Room.insertMany(sampleRooms);

    console.log('Sample rooms inserted successfully');
    process.exit(0);
  } catch (error) {
    console.error('Failed to seed rooms:', error.message);
    process.exit(1);
  }
};

seedRooms();
