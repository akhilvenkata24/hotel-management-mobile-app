require('dotenv').config();
const { randomUUID } = require('crypto');
const connectDB = require('./config/db');
const Room = require('./models/Room');

const baseRooms = [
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
  {
    _id: randomUUID(),
    type: 'Executive Room',
    price: 220,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
    description: 'A premium executive room designed for business travelers who want comfort and style.',
  },
  {
    _id: randomUUID(),
    type: 'Family Room',
    price: 260,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    description: 'A spacious family room with multiple beds and extra space for group stays.',
  },
  {
    _id: randomUUID(),
    type: 'Single Room',
    price: 80,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    description: 'A compact and affordable room for solo travelers and short stays.',
  },
  {
    _id: randomUUID(),
    type: 'Presidential Suite',
    price: 450,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
    description: 'The most luxurious suite with premium interiors, large living space, and top-tier amenities.',
  },
  {
    _id: randomUUID(),
    type: 'Couple Room',
    price: 140,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    description: 'A cozy room ideal for couples with a warm and private atmosphere.',
  },
  {
    _id: randomUUID(),
    type: 'Premium Suite',
    price: 320,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    description: 'A stylish suite with upgraded furniture, larger living space, and refined design.',
  },
  {
    _id: randomUUID(),
    type: 'Budget Room',
    price: 60,
    availability: true,
    imageUrl: 'https://images.unsplash.com/photo-1468824357306-a439d58ccb1c?auto=format&fit=crop&w=1200&q=80',
    description: 'An economical room option with essential comfort and great value.',
  },
];

const roomMetadata = [
  {
    hotelName: 'Ocean Pearl Hotel',
    location: {
      area: 'Beach Road',
      city: 'Visakhapatnam',
      country: 'India',
      address: '12 Beach Road, Visakhapatnam',
    },
    facilities: ['Free WiFi', 'Breakfast Included', 'Pool Access', 'Airport Shuttle'],
    rating: 4.6,
    totalReviews: 328,
    maxGuests: 2,
    bedType: 'King Bed',
  },
  {
    hotelName: 'City Stay Inn',
    location: {
      area: 'MG Road',
      city: 'Bengaluru',
      country: 'India',
      address: '45 MG Road, Bengaluru',
    },
    facilities: ['Free WiFi', '24x7 Front Desk', 'Parking'],
    rating: 4.2,
    totalReviews: 211,
    maxGuests: 2,
    bedType: 'Queen Bed',
  },
  {
    hotelName: 'Grand Skyline Suites',
    location: {
      area: 'Banjara Hills',
      city: 'Hyderabad',
      country: 'India',
      address: '8 Skyline Plaza, Hyderabad',
    },
    facilities: ['Free WiFi', 'Lounge Access', 'Gym', 'Spa'],
    rating: 4.8,
    totalReviews: 452,
    maxGuests: 4,
    bedType: 'King Bed',
  },
  {
    hotelName: 'Business Bay Residency',
    location: {
      area: 'HiTech City',
      city: 'Hyderabad',
      country: 'India',
      address: '101 Business Bay, Hyderabad',
    },
    facilities: ['High-Speed WiFi', 'Work Desk', 'Conference Room', 'Breakfast Included'],
    rating: 4.5,
    totalReviews: 287,
    maxGuests: 2,
    bedType: 'Queen Bed',
  },
  {
    hotelName: 'Sunrise Family Resort',
    location: {
      area: 'ECR',
      city: 'Chennai',
      country: 'India',
      address: '22 ECR Road, Chennai',
    },
    facilities: ['Kids Play Area', 'Free WiFi', 'Pool Access', 'Complimentary Breakfast'],
    rating: 4.4,
    totalReviews: 198,
    maxGuests: 5,
    bedType: 'Two Double Beds',
  },
  {
    hotelName: 'Solo Comfort Lodge',
    location: {
      area: 'Railway Station Road',
      city: 'Vijayawada',
      country: 'India',
      address: '10 Station Road, Vijayawada',
    },
    facilities: ['Free WiFi', 'Self Check-in', 'Laundry Service'],
    rating: 4.1,
    totalReviews: 142,
    maxGuests: 1,
    bedType: 'Single Bed',
  },
  {
    hotelName: 'Royal Crown Palace',
    location: {
      area: 'Civil Lines',
      city: 'Delhi',
      country: 'India',
      address: '77 Crown Avenue, Delhi',
    },
    facilities: ['Butler Service', 'Private Lounge', 'Spa', 'Airport Transfer'],
    rating: 4.9,
    totalReviews: 512,
    maxGuests: 6,
    bedType: 'King Bed',
  },
  {
    hotelName: 'Moonlight Retreat',
    location: {
      area: 'Lake View',
      city: 'Udaipur',
      country: 'India',
      address: '18 Lake View Road, Udaipur',
    },
    facilities: ['Free WiFi', 'Romantic Decor', 'Candlelight Dinner Add-on'],
    rating: 4.3,
    totalReviews: 176,
    maxGuests: 2,
    bedType: 'Queen Bed',
  },
  {
    hotelName: 'Imperial Grand Suites',
    location: {
      area: 'Downtown',
      city: 'Mumbai',
      country: 'India',
      address: '250 Downtown Street, Mumbai',
    },
    facilities: ['Sea View', 'Mini Bar', 'Gym', 'Spa', 'Free WiFi'],
    rating: 4.7,
    totalReviews: 389,
    maxGuests: 4,
    bedType: 'King Bed',
  },
  {
    hotelName: 'Quick Stay Budget Inn',
    location: {
      area: 'Old Town',
      city: 'Pune',
      country: 'India',
      address: '5 Old Town Lane, Pune',
    },
    facilities: ['Free WiFi', 'Parking', '24x7 Front Desk'],
    rating: 3.9,
    totalReviews: 119,
    maxGuests: 2,
    bedType: 'Double Bed',
  },
];

const sampleRooms = baseRooms.map((room, index) => ({
  ...room,
  ...roomMetadata[index],
}));

const seedBookings = async () => {
  const Booking = require('./models/Booking');
  const rooms = await Room.find().lean();

  if (rooms.length < 4) {
    throw new Error('Not enough rooms to seed bookings');
  }

  const bookingSamples = [
    {
      roomId: rooms[0]._id,
      userName: 'Akhil',
      date: '2026-04-24',
      status: 'confirmed',
    },
    {
      roomId: rooms[1]._id,
      userName: 'Priya',
      date: '2026-04-25',
      status: 'confirmed',
    },
    {
      roomId: rooms[2]._id,
      userName: 'Rahul',
      date: '2026-04-26',
      status: 'pending',
    },
    {
      roomId: rooms[3]._id,
      userName: 'Sneha',
      date: '2026-04-27',
      status: 'cancelled',
    },
  ];

  await Booking.deleteMany();
  await Booking.insertMany(bookingSamples);
};

const seedRooms = async () => {
  try {
    await connectDB();
    await Room.deleteMany();
    await Room.insertMany(sampleRooms);
    await seedBookings();

    console.log('Sample rooms inserted successfully');
    process.exit(0);
  } catch (error) {
    console.error('Failed to seed rooms:', error.message);
    process.exit(1);
  }
};

seedRooms();
