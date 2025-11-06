const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');
const Post = require('../models/Post');
const auth = require('../middleware/auth');

router.post('/:postId', auth, async (req, res) => {
  const { text } = req.body;
  const post = await Post.findById(req.params.postId);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  const comment = new Comment({ post: req.params.postId, author: req.user.id, text });
  await comment.save();
  res.status(201).json(comment);
});

router.get('/:postId', async (req, res) => {
  const comments = await Comment.find({ post: req.params.postId }).populate('author', 'username name').sort({ createdAt: 1 });
  res.json(comments);
});

module.exports = router;
