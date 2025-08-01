const express = require('express');
const router = express.Router();
const articleController = require('./../controllers/articleController');

// Add this route to fetch all articles as JSON
router.get('/', articleController.getAll);  // Endpoint to fetch all articles

router.get('/new', articleController.getNew);
router.get('/:id', articleController.getById);
router.get('/:id/edit', articleController.getEdit);
router.put('/:id', articleController.update);
router.post('/', articleController.create);
router.delete('/:id', articleController.delete);

module.exports = router;
