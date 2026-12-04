const express = require('express');
const { db } = require('../db/banco');

const router = express.Router();

const SETORES_VALIDOS = ['Financeiro', 'Recursos Humanos', 'Recepção', 'Almoxarifado', 'Tecnologia'];

router.get('/', (req, res) => {
  res.json(db.prepare('SELECT id_cliente, nome FROM cliente ORDER BY nome').all());
});

router.post('/', (req, res) => {
  const { nome, setor, telefone } = req.body;
  if (!nome || !nome.trim()) {
    return res.status(400).json({ erro: 'Informe o nome do cliente' });
  }
  if (setor && !SETORES_VALIDOS.includes(setor)) {
    return res.status(400).json({ erro: 'Setor inválido' });
  }
  db.prepare('INSERT INTO cliente (nome, setor, telefone) VALUES (?, ?, ?)')
    .run(nome.trim(), setor || null, telefone);
  res.json({ ok: true });
});

module.exports = router;