// controllers/mpr.controller.js

const db = require("../models");
const puppeteer = require("puppeteer");
const path = require("path");
const ejs = require("ejs");
const { log } = require("util");
const { Op, fn, col, where, literal } = require("sequelize");
const { 
  getVendoreName, 
  getNameVendore, 
  getProjectName, 
  MPrDeatils, 
  getWorkOrderNumber, 
  getName, 
  getManagerDetails
} = require("../helper/helper");
const modelAttendance = require("../models/model.attendance");
const vender = db.vendorModel;

function getDefaultMonth() {
  const now = new Date();
  const month = now.getMonth().toString().padStart(2, "0"); // current month (0-based)
  const year = now.getFullYear();
  return `${month}-${year}`;
}

const listMPR = async (req, res) => {
  const employeeData = await db.WorkerModel.findAll();
  console.log(employeeData, "Himanshu");

  const result = await db.WorkerModel.findAll({
    attributes: [
      "projectId",
      "vendorId",
      [fn("GROUP_CONCAT", literal("Name SEPARATOR ', '")), "employeeNames"],
    ],
    group: ["projectId", "vendorId"],
  });

  const formattedResult = result.map((r) => {
    const plain = r.get({ plain: true });
    return {
      projectId: plain.projectId,
      vendorId: plain.vendorId,
      employeeNames: plain.employeeNames
        ? plain.employeeNames.split(", ").map((name) => name.trim())
        : [],
    };
  });

  const resultData = [];
  for (let i = 0; i < formattedResult.length; i++) {
    const projectDetail = await getProjectName(formattedResult[i].projectId);
   
    resultData.push({
      project_id: formattedResult[i].projectId,
      employeeName: formattedResult[i].employeeNames,
      project_name: projectDetail.ProjectName,
      vendorId: formattedResult[i].vendorId,
      vendor_name: await getNameVendore(formattedResult[i].vendorId),
      month: getDefaultMonth(),
      project_WorkOrderNo: await getWorkOrderNumber(formattedResult[i].projectId),
     
    });
  }

  return res.json(resultData, result);
};

const generateHTML = async (projectId, month) => {
  const project = await db.table_projects.findByPk(projectId);
  const employees = await db.table_employeezs.findAll({
    where: { project_id: projectId },
  });
  const attendance = await db.attendance.findAll({ where: { month: month } });
  const m = parseInt(month.split("-")[0]),
    y = parseInt(month.split("-")[1]);
  const days = new Date(y, m, 0).getDate();
  const rows = employees.map((emp) => {
    const rec = attendance.filter((a) => a.employee_id === emp.id);
    const leaveCount = rec.filter((r) => r.status === "A").length;
    return { ...emp.toJSON(), leaveCount };
  });
  return ejs.renderFile(path.join(__dirname, "../views/mpr.ejs"), {
    project,
    month,
    rows,
    days,
  });
};

const downloadMPR = async (req, res, viewOnly = false) => {
  const html = await generateHTML(req.params.id, req.query.month);
  const browser = await puppeteer.launch({ args: ["--no-sandbox"] });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "networkidle0" });
  if (viewOnly) {
    const pdf = await page.pdf({ format: "A4", printBackground: true });
    await browser.close();
    res.contentType("application/pdf");
    return res.end(pdf);
  }
  await page.pdf({
    path: `/tmp/mpr_${req.params.id}_${req.query.month}.pdf`,
    format: "A4",
    printBackground: true,
  });
  await browser.close();
  return res.download(
    `/tmp/mpr_${req.params.id}_${req.query.month}.pdf`,
    `MPR_${req.query.month}.pdf`
  );
};

const mprGenerator = async (req, res) => {
  try {
    const projectId = req.query.projectId;
    const monthId = req.query.monthId;
    const vendorId = req.query.vendorId;

    if (!projectId) {
      return res.status(400).send({ status: false, message: "Enter projectId" });
    }
    if (!monthId) {
      return res.status(400).send({ status: false, message: "Enter MONTH id" });
    }
    if (!vendorId) {
      return res.status(400).send({ status: false, message: "Enter vendor id" });
    }

    const [monthStr, yearStr] = monthId.split("-");
    const monthIndex = parseInt(monthStr, 10) - 1; // convert to 0-based index
    const monthName = new Date(2025, monthIndex).toLocaleString("default", {
      month: "long",
    });
    const monthNameEng = `${monthName} ${yearStr}`;

    const projectDetails = await db.projectModel.findOne({
      where: { ProjectID: projectId },
    });

    if (!projectDetails) {
      return res.status(404).send({ status: false, message: "Project not found" });
    }

    // ✅ Use helper to fetch WorkOrderNo instead of directly accessing projectDetails.WorkOrderNo
    const workOrderNo = await getWorkOrderNumber(projectId);

    const employeeDetail = await db.WorkerModel.findAll({
      where: {
        projectId: projectDetails.ProjectID,
        vendorId: parseInt(vendorId),
      },
    });

    const resultData = [];
    for (let i = 0; i < employeeDetail.length; i++) {
      const mprData = await MPrDeatils(monthId, employeeDetail[i].attendance_id);
      resultData.push({
        name: employeeDetail[i].Name,
        Description: employeeDetail[i].Description,
        leave: mprData.leave,
        periodFrom: mprData.periodFrom,
        periodTo: mprData.periodTo,
      });
    }
const managerDetail=await getManagerDetails(projectDetails.ManagerId)
    return res.status(200).send({
      ProjectName: projectDetails.ProjectName,
      ManagerName: managerDetail.name,
      Designation:managerDetail.Designation,
      workOrderNo, 
      Month: monthNameEng,
      mprData: resultData,
    });
  } catch (error) {
    return res.status(500).send({ status: false, message: error.message });
  }
};

module.exports = {
  listMPR,
  downloadMPRView: (req, res) => downloadMPR(req, res, true),
  downloadMPRFile: (req, res) => downloadMPR(req, res, false),
  mprGenerator,
};
