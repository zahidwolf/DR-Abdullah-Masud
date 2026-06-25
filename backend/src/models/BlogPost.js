const mongoose = require('mongoose');

const blogPostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  excerpt: { type: String },
  content: { type: String },
  thumbnail: { type: String },
  author: {
    type: String,
    default: 'Dr. Abdullah Al Masud — Head of Department, Oral & Maxillofacial Surgery, Dhaka Dental College & Hospital',
  },
  publishedAt: { type: Date, default: Date.now },
  isPublished: { type: Boolean, default: true },
});

module.exports = mongoose.model('BlogPost', blogPostSchema);
