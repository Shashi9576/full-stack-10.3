const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const auth = require('../middleware/auth');

// create post
router.post('/', auth, async (req, res) => {
  const { content } = req.body;
  if (!content) return res.status(400).json({ message: 'Content required' });
  const post = new Post({ author: req.user.id, content });
  await post.save();
  res.status(201).json(post);
});

// get feed
router.get('/', async (req, res) => {
  const posts = await Post.find().populate('author', 'username name').sort({ createdAt: -1 });
  res.json(posts);
});

// like/unlike
router.post('/:id/like', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Not found' });
  const idx = post.likes.findIndex(id => id.toString() === req.user.id);
  if (idx === -1) post.likes.push(req.user.id); else post.likes.splice(idx,1);
  await post.save();
  res.json(post);
});

// delete (author only)
router.delete('/:id', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Not found' });
  if (post.author.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  await post.remove();
  res.json({ message: 'Deleted' });
});

module.exports = router;
