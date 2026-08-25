const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Autorise les requêtes externes (CORS) et le format JSON
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Base de données en mémoire
let orders = [
  { id: 'A1B2', type: 'reparation', model: 'iPhone 13', status: 'nouveau', createdAt: new Date().toISOString() }
];

// 1. Lire toutes les commandes (GET)
app.get('/api/orders', (req, res) => {
  res.json(orders);
});

// 2. Ajouter une nouvelle commande (POST)
app.post('/api/orders', (req, res) => {
  const newOrder = req.body;
  orders.unshift(newOrder); // Ajoute au début de la liste
  console.log("Nouvelle commande REIZERSE reçue :", newOrder.id);
  res.status(201).json({ message: 'Commande enregistrée avec succès' });
});

// 3. Modifier le statut d'une commande (PATCH)
app.patch('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (order) {
    order.status = req.body.status;
    console.log(`Statut mis à jour pour ${req.params.id} : ${req.body.status}`);
    res.json({ message: 'Statut mis à jour' });
  } else {
    res.status(404).json({ message: 'Commande introuvable' });
  }
});

// Lancement du serveur
app.listen(PORT, () => {
  console.log(`Serveur REIZERSE API démarré sur http://localhost:${PORT}`);
});