const express = require("express");
const router = express.Router();

let posts = [];

// GET all posts
router.get("/", (req, res) => {
  res.json(posts);
});

// CREATE post
router.post("/", (req, res) => {
  const post = {
    id: posts.length + 1,
    title: req.body.title,
    content: req.body.content
  };

  posts.push(post);
  res.status(201).json(post);
});

// UPDATE post
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const post = posts.find(p => p.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  post.title = req.body.title;
  post.content = req.body.content;

  res.json(post);
});

// DELETE post
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  posts = posts.filter(p => p.id !== id);

  res.json({ message: "Post deleted" });
});

module.exports = router;