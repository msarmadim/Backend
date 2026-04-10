import React from 'react';
import { BaseUrl_API, BaseUrl } from '../../utils/baseUrl';

const CircleImage = ({ imageUrl }) => {

  
  return (
    <div className='h-14 w-14 rounded-full'>
      {
        !imageUrl 
        ? <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" className="rounded-full h-[50px] object-cover" alt="" /> 
        : <img src={`${BaseUrl_API}/images/${imageUrl}`} className="rounded-full w-[48px] h-[45px] object-fill" alt="" />
      }
    </div>
  );
};

export default React.memo(CircleImage);

