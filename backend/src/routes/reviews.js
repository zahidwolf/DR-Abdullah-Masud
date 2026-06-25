const express = require('express');
const { body } = require('express-validator');
const {
  createReview,
  getApprovedReviews,
  approveReview,
} = require('../controllers/reviewController');

const router = express.Router();

router.post(
  '/',
  [
    body('patientName').trim().notEmpty().withMessage('Patient name is required'),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    body('comment').trim().notEmpty().withMessage('Comment is required'),
  ],
  createReview
);

router.get('/', getApprovedReviews);

router.patch('/:id/approve', approveReview);

module.exports = router;
