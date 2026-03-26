const moment = require("moment");

const WORK_START = moment("09:00 AM", "hh:mm A");
const WORK_END = moment("05:30 PM", "hh:mm A");

function calculateShortTime(inTimeStr, outTimeStr) {
    const inTime = moment(inTimeStr, "DD/MM/YYYY hh:mm:ss A");
    const outTime = moment(outTimeStr, "DD/MM/YYYY hh:mm:ss A");

    if (!inTime.isValid() || !outTime.isValid()) return { shortMinutes: 0, duration: 0 };

    const actualDuration = moment.duration(outTime.diff(inTime)).asMinutes();
    const expectedDuration = moment.duration(WORK_END.diff(WORK_START)).asMinutes();

    let shortMinutes = 0;
    if (actualDuration < expectedDuration) shortMinutes = expectedDuration - actualDuration;

    return { shortMinutes, duration: actualDuration };
}

module.exports = calculateShortTime;
