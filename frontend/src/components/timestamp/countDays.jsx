import React from 'react';
import moment from 'moment';

const TimeAgo = ({ timestamp }) => {
    console.log(timestamp,"timestamp 58467589357468357476*&**(*(*(*(&*(&&*((*")
  // Convert timestamp to a moment object
  const momentTimestamp = moment(timestamp);

  // Calculate the time difference from now and format it
  const timeAgo = momentTimestamp.fromNow();

  console.log(timeAgo,"klklklkl")
  return (
    <span className='text-[#333]'>{timeAgo}</span>
  );
};

export default TimeAgo;
