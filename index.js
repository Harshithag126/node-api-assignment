const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

app.use(bodyParser.json());

let items = [];
let nextId = 1;

// GET all items
app.get('/items', (req, res) => res.json(items));

// POST new item
app.post('/items', (req, res) => {
  const newItem = { id: nextId++, name: req.body.name || '', value: req.body.value || '' };
  items.push(newItem);
  res.status(201).json(newItem);
});

// PATCH item by id
app.patch('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const found = items.find(i => i.id === id);
  if (!found) return res.status(404).json({ error: 'Not found' });
  if (req.body.name !== undefined) found.name = req.body.name;
  if (req.body.value !== undefined) found.value = req.body.value;
  res.json(found);
});

// DELETE item by id
app.delete('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = items.findIndex(i => i.id === id);
  if (index === -1) return res.status(404).json({ error: 'Not found' });
  const deleted = items.splice(index, 1)[0];
  res.json(deleted);
});

app.listen(port, () => console.log(`Server running on port ${port}`));
