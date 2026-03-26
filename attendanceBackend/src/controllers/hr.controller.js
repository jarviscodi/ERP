const db = require("../models");
const HRmodel = db.HRModel;
const SECRET_KEY = process.env.SECRET_KEY || "509526";
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const createHr = async (req, res) => {
  try {
    const { firstName, email, password } = req.body;
    const hr = await HRmodel.create({ name: firstName, email, password });
    return res.status(201).json(hr);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const hrLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const getHr = await HRmodel.findOne({ email, password });
    if (!getHr) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const token = jwt.sign({ id: getHr.id }, SECRET_KEY, { expiresIn: "1h" });

    return res
      .status(200)
      .send({
        status: true,
        auth: true,
        token: token,
        message: "login successfully",
      });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getAllHr = async (req, res) => {
  try {
    const getHr = await HRmodel.findAll({
      attributes: ["id", "name", "email"],
    });
    if (getHr.length == 0) {
      return res.status(401).json({ message: "Not found" });
    }

    return res
      .status(200)
      .send({ status: true, data: getHr, message: "Data found successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const updateHr = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const id = req.params.id;
    const getHr = await HRmodel.findOne({
      where: {
        id: id,
      },
    });
    if (!getHr) {
      return res.status(401).json({ message: "Not found" });
    }

    await HRmodel.update(
      { name, email, password },
      {
        where: {
          id: id,
        },
      }
    );

    return res
      .status(200)
      .send({ status: true, message: "data updated successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
const deleteHr = async (req, res) => {
  try {
    const getHr = await HRmodel.findAll({
      attributes: ["id", "name", "email"],
    });
    if (getHr.length == 0) {
      return res.status(401).json({ message: "Not found" });
    }

    return res
      .status(200)
      .send({ status: true, data: getHr, message: "Data found successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
module.exports = {
  createHr,
  hrLogin,
  getAllHr,
  updateHr,
  deleteHr,
};
