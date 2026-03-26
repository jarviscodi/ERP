module.exports = (sequelize, DataTypes) => {
  const captchaModel = sequelize.define("captcha", {
    hash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    createdDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    isVerify: {
      type: DataTypes.ENUM("verified", "unverified"),
      defaultValue: "unverified",
    },
  });

  return captchaModel;
};
