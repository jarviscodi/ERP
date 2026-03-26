// utils/attendanceTable.js
const createAttendanceTable = async (month, year, sequelize) => {
  const daysInMonth = new Date(year, month, 0).getDate(); // e.g., 30 for June

  const fields = ['id INT AUTO_INCREMENT PRIMARY KEY', 'name VARCHAR(100)'];

  for (let i = 1; i <= daysInMonth; i++) {
    fields.push(`d${i} VARCHAR(2)`);
  }

  const tableName = `attendance_${year}_${String(month).padStart(2, '0')}`;
  const createTableSQL = `CREATE TABLE IF NOT EXISTS ${tableName} (${fields.join(', ')})`;

  await sequelize.query(createTableSQL);
};

module.exports = { createAttendanceTable };
