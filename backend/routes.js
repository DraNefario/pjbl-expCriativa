const express = require('express');
const router = express.Router();
const db = require('./db');

router.get('/carros', (req, res) => {
  db.query('SELECT * FROM carros', (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

router.get('/carros/:id', (req, res) => {
  db.query(
    'SELECT * FROM carros WHERE id=?',
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json(result[0]);
    }
  );
});

router.post('/carros', (req, res) => {
  const { modelo, marca, ano, carroceria, motor } = req.body;

  if (!modelo || !marca || !ano) {
    return res.status(400).json({ error: 'Campos obrigatórios ausentes' });
  }

  db.query(
    'INSERT INTO carros (modelo, marca, ano, carroceria, motor) VALUES (?,?,?,?,?)',
    [modelo, marca, ano, carroceria, motor],
    err => {
      if (err) return res.status(500).send(err);
      res.sendStatus(201);
    }
  );
});

router.put('/carros/:id', (req, res) => {
  const { modelo, marca, ano, carroceria, motor } = req.body;

  if (!modelo || !marca || !ano) {
    return res.status(400).json({ error: 'Campos obrigatórios ausentes' });
  }

  db.query(
    'UPDATE carros SET modelo=?,marca=?,ano=?,carroceria=?,motor=? WHERE id=?',
    [modelo, marca, ano, carroceria, motor, req.params.id],
    err => {
      if (err) return res.status(500).send(err);
      res.sendStatus(200);
    }
  );
});

router.delete('/carros/:id', (req, res) => {
  db.query(
    'DELETE FROM carros WHERE id=?',
    [req.params.id],
    err => {
      if (err) return res.status(500).send(err);
      res.sendStatus(200);
    }
  );
});

module.exports = router;