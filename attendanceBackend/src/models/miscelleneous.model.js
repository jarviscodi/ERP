module.exports = (sequelize, DataTypes) => {
  const Miscellaneous = sequelize.define("miscellaneous", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    workerId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    Date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    Reason: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    tableName: 'miscellaneous',  // Make sure this matches your DB table name
    timestamps: false           // Optional: Only if you're not using createdAt/updatedAt
  });

  return Miscellaneous;
};
