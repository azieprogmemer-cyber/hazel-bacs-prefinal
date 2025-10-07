const express = require('express')
const router = express.Router()


const{ Player, Match }  = require('../models')

router.post('/api/player-team', async(req,res) => {   
   try {
    const player = req.body;
    console.log(team)    
    await Player.create(player);    
    res.status(200).send({
        message:"Successfully created",
    });

   }catch (error) {
    res.status(500).send({
        message: "an error occured during adding player",
        error,
    });
   }
});
router.get('/api/player-team?teamID', async(req, res) => {
   try {

    const listOfPlayer = await Player.findAll();
    console.log(listOfPlayer)
    res.status(200).json (listOfPlayer)
   }catch (error) {
    res.status(500).send({
        message: "an error occured during retrieving player",
        error,
    });
   }
});
module.exports = router;