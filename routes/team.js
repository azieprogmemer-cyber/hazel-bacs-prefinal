const express = require('express')
const router = express.Router()


const{ Team, Match }  = require('../models')

router.post('/api/new', async(req,res) => {   
   try {
    const team = req.body;
    console.log(team)    
    await Team.create(team);    
    res.status(200).send({
        message:"Successfully created",
    });

   }catch (error) {
    res.status(500).send({
        message: "an error occured during adding team",
        error,
    });
   }
});

router.get('/api/team', async(req, res) => {
   try {

    const listOfTeam = await Team.findAll();
    console.log(listOfTeam)
    res.status(200).json (listOfTeam)
   }catch (error) {
    res.status(500).send({
        message: "an error occured during retrieving team",
        error,
    });
   }
});module.exports = router;