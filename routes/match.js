const express = require('express');
const router = express.Router();

const { Match } = require('../models');
const Player = require('/api/models/Player');
const { where } = require('sequelize');


router.post('/api/match', async (req, res) => {
  try {
    const match = req.body;
    await Match.create(match);
    res.status(200).send({
      message: "Successfully created match",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occurred during match creation",
      error,
    });
  }
});


router.post('/api/match', async (req, res) => {
  try {
    const match = req.body;
    await Match.create(match);
    res.status(200).send({
      message: "Successfully created match",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occurred during match creation",
      error,
    });
  }
});

router.get('/api/match/:id', async (req, res) => {
  const playId = req.params.id;
  try {
    const matchList = await Match.findAll({
      where: { PlayerId: playId },
    });
    res.status(200).json(matchList);
  } catch (error) {
    res.status(500).send({
      message: "Error while retrieving matches for this player",
      error,
    });
  }
});

module.exports = router;


