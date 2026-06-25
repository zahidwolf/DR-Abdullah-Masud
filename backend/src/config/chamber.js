const VISITING_HOURS = {
  appointmentTimeSlots: [
    '5:00 PM',
    '5:30 PM',
    '6:00 PM',
    '6:30 PM',
    '7:00 PM',
    '7:30 PM',
    '8:00 PM',
    '8:30 PM',
    '9:00 PM',
    '9:30 PM',
  ],
};

function isFridayDate(value) {
  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date.getDay() === 5;
}

module.exports = { VISITING_HOURS, isFridayDate };
