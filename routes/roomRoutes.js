const express = require('express');
const {
  getRooms,
  getAvailableRooms,
  getRoomById,
  createRoom,
  updateRoom,
  updateRoomAvailability,
} = require('../controllers/roomController');

const router = express.Router();

router.get('/', getRooms);
router.get('/available', getAvailableRooms);
router.get('/:id', getRoomById);
router.post('/', createRoom);
router.put('/:id', updateRoom);
router.patch('/:id/availability', updateRoomAvailability);

module.exports = router;
