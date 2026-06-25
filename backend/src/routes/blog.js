const express = require('express');
const { body } = require('express-validator');
const { getAllPosts, getPostBySlug, createPost } = require('../controllers/blogController');

const router = express.Router();

router.get('/', getAllPosts);

router.get('/:slug', getPostBySlug);

router.post(
  '/',
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('slug').trim().notEmpty().withMessage('Slug is required'),
  ],
  createPost
);

module.exports = router;
