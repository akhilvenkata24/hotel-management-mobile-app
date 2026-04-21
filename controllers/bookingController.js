const mongoose = require('mongoose');
const Booking = require('../models/Booking');
const Room = require('../models/Room');

const createBooking = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { roomId, userName, date, status } = req.body;

    let createdBooking;

    await session.withTransaction(async () => {
      const room = await Room.findById(roomId).session(session);

      if (!room) {
        throw new Error('Room not found');
      }

      if (!room.availability) {
        throw new Error('Room is not available');
      }

      createdBooking = await Booking.create(
        [{ roomId, userName, date, status }],
        { session }
      );

      room.availability = false;
      await room.save({ session });
    });

    session.endSession();
    return res.status(201).json(createdBooking[0]);
  } catch (error) {
    session.endSession();

    const statusCode =
      error.message === 'Room not found' || error.message === 'Room is not available'
        ? 400
        : 500;

    return res.status(statusCode).json({ message: error.message });
  }
};

const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('roomId')
      .sort({ createdAt: -1 });

    return res.status(200).json(bookings);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getBookingsByUser = async (req, res) => {
  try {
    const { userName } = req.params;

    const bookings = await Booking.find({ userName })
      .populate('roomId')
      .sort({ createdAt: -1 });

    return res.status(200).json(bookings);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const deleteBooking = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { id } = req.params;

    await session.withTransaction(async () => {
      const booking = await Booking.findById(id).session(session);

      if (!booking) {
        throw new Error('Booking not found');
      }

      await Booking.findByIdAndDelete(id, { session });

      await Room.findByIdAndUpdate(
        booking.roomId,
        { availability: true },
        { new: true, runValidators: true, session }
      );
    });

    session.endSession();
    return res.status(200).json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    session.endSession();

    const statusCode = error.message === 'Booking not found' ? 404 : 500;

    return res.status(statusCode).json({ message: error.message });
  }
};

module.exports = {
  createBooking,
  getBookings,
  getBookingsByUser,
  deleteBooking,
};
