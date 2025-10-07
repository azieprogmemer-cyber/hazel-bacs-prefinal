const express = require("express");
const app = express();
const port = 3005;

const matchRouter = require("/api/routes/match");
const playerRouter = require("/api/routes/player");
const teamRouter = require("/api/routes/team");

const db = require("./models"); // Make sure this path is correct

app.use(express.json()); // JSON middleware should come first

app.use('/api/match', matchRouter);
app.use('/api/player', playerRouter);
app.use('/api/team', teamRouter);

db.sequelize.sync().then(() => {
  app.listen(port, () =>
    console.log(`Listening at http://localhost:${port}`)
  );
});

