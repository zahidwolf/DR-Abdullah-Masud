const express = require('express');
const { body } = require('express-validator');
const {
  createAppointment,
  getAppointments,
  updateAppointmentStatus,
} = require('../controllers/appointmentController');
const { VISITING_HOURS, isFridayDate } = require('../config/chamber');

const router = express.Router();

router.post(
  '/',
  [
    body('patientName').trim().notEmpty().withMessage('Patient name is required'),
    body('phone').trim().notEmpty().withMessage('Phone number is required'),
    body('preferredDate')
      .notEmpty()
      .withMessage('Preferred date is required')
      .custom((value) => {
        if (isFridayDate(value)) {
          throw new Error('The chamber is closed on Fridays');
        }
        return true;
      }),
    body('preferredTime')
      .trim()
      .notEmpty()
      .withMessage('Preferred time is required')
      .custom((value) => {
        if (!VISITING_HOURS.appointmentTimeSlots.includes(value)) {
          throw new Error('Invalid time slot selected');
        }
        return true;
      }),
  ],
  createAppointment
);

router.get('/', getAppointments);

router.patch('/:id', updateAppointmentStatus);

module.exports = router;
