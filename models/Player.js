module.exports = (sequelize, DataTypes) => {
    const Player = sequelize.define("Player", {
        name:{
            type: DataTypes.STRING,
            allowNull: false},
        position:{
            type: DataTypes.STRING,
            allowNull: true
        },
    

    });

    Player.associate = (models) => {
        Player.hasMany(models.Team)
    };
    return Player
}