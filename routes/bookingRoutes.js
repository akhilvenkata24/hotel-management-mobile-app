const express = require('express');
const {
  createBooking,
  getBookings,
  getBookingsByUser,
  deleteBooking,
} = require('../controllers/bookingController');

const router = express.Router();

router.post('/', createBooking);
router.get('/', getBookings);
router.get('/user/:userName', getBookingsByUser);
router.delete('/:id', deleteBooking);

module.exports = router;
