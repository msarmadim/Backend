import React from 'react';

const DateTimeDisplay = ({ timestamp }) => {
  const formattedDate = new Date(timestamp).toLocaleString();
  const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayOfWeek = daysOfWeek[new Date(timestamp).getDay()];

  return (
    <div>
      <p>Date: {formattedDate}</p>
      <p>Day : {dayOfWeek}</p>
    </div>
  );
};

export default DateTimeDisplay;
