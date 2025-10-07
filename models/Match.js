module.exports = (sequelize, DataTypes) => {
    const Guess = sequelize.define("Guess", {
        scheduled_date:{
            type: DataTypes.DATE,
            allowNull: false},
        location:{
            type: DataTypes.STRING,
            allowNull: false
        },
        home_score:{
            type: DataTypes.INTEGER,
            allowNull: false
        },
         away_score:{
            type: DataTypes.INTEGER,
            allowNull: false
        },
         away_team_id:{
            type: DataTypes.INTEGER,
            allowNull: false
        },
         home_team_id:{
            type: DataTypes.INTEGER,
            allowNull: false
        },
         winner_id:{
            type: DataTypes.INTEGER,
            allowNull: false
         }
    });
       

    Match.associate = (models) => {
         Match.belongsTo(models.Team, {
         forgeforeignKey: "home_Match_id",
         });
          Match.belongsTo(models.Team, {
         forgeforeignKey: "away_Match_id",
         });
          Match.belongsTo(models.Team, {
         forgeforeignKey: "Winner_id",
         });
        Match.belongsTo(models.Player)
        
    };
    return Match
}