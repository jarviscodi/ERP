module.exports = (sequelize, Sequelize, Databases) => {
  const userModel = sequelize.define("table_userz", {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: Sequelize.STRING,
      allowNull: false
    },
    email: {
      type: Sequelize.STRING,
      allowNull: false,
      unique:true
    },
    role: {
      type: Sequelize.ENUM("HR","Manager","CEO","DDG"), // fixed here
      allowNull: false
    },
    access_token:{
      type: Sequelize.TEXT, // fixed here
      allowNull: true
    },
    password: {
      type: Sequelize.STRING,
      allowNull: false
    }
  });

  return userModel;
};
