const Room = require('../models/Room');

const getRooms = async (req, res) => {
  try {
    const { availability, type, city, hotelName, facility } = req.query;
    const filter = {};

    if (availability !== undefined) {
      filter.availability = availability === 'true';
    }

    if (type) {
      filter.type = { $regex: type, $options: 'i' };
    }

    if (city) {
      filter['location.city'] = { $regex: city, $options: 'i' };
    }

    if (hotelName) {
      filter.hotelName = { $regex: hotelName, $options: 'i' };
    }

    if (facility) {
      filter.facilities = { $regex: facility, $options: 'i' };
    }

    const rooms = await Room.find(filter).sort({ createdAt: -1 });
    res.status(200).json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getRoomDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const room = await Room.findById(id);

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    return res.status(200).json({
      id: room._id,
      type: room.type,
      hotelName: room.hotelName,
      location: room.location,
      price: room.price,
      availability: room.availability,
      imageUrl: room.imageUrl,
      description: room.description,
      facilities: room.facilities,
      rating: room.rating,
      totalReviews: room.totalReviews,
      maxGuests: room.maxGuests,
      bedType: room.bedType,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getAvailableRooms = async (req, res) => {
  try {
    const rooms = await Room.find({ availability: true }).sort({ createdAt: -1 });

    return res.status(200).json(rooms);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getRoomById = async (req, res) => {
  try {
    const { id } = req.params;

    const room = await Room.findById(id);

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    return res.status(200).json(room);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const createRoom = async (req, res) => {
  try {
    const room = await Room.create(req.body);
    res.status(201).json(room);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateRoom = async (req, res) => {
  try {
    const { id } = req.params;

    const room = await Room.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    return res.status(200).json(room);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

const updateRoomAvailability = async (req, res) => {
  try {
    const { id } = req.params;
    const { availability } = req.body;

    if (typeof availability !== 'boolean') {
      return res
        .status(400)
        .json({ message: 'availability must be a boolean value' });
    }

    const room = await Room.findByIdAndUpdate(
      id,
      { availability },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    return res.status(200).json(room);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getRooms,
  getAvailableRooms,
  getRoomDetails,
  getRoomById,
  createRoom,
  updateRoom,
  updateRoomAvailability,
};
