import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import getAxiosInstance from '../../utils/axios.config';
import { BaseUrl_API } from '../../utils/baseUrl';
import whatsapp from '../../images/whatsapp.png'
import instagram from '../../images/instagram.png'
import twitter from '../../images/twitter.png'
import facebook from '../../images/facebook.png'
import linkedin from '../../images/linkedin.png'

function ViewDetails({ userId, setIs_view }) {
  const [userDetails, setUserDetails] = useState([]);
  const navigate = useNavigate();

  const fetchuserDetails = async () => {
    try {
      const response = await getAxiosInstance().get(`/getidbyuser/${userId}`);
      const data = response?.data?.data;
      setUserDetails(data);
    } catch (error) {
      console.error('Error fetching user data: ', error);
    }
  };

  useEffect(() => {
    fetchuserDetails();
  }, []);

  const formFields = [
    {
      label: 'Name',
      id: 'name',
      value: userDetails?.FirstName || '',
    
    },
    // {
    //   label: 'E-mail',
    //   id: 'email',
    //   value: userDetails?.email || '',
    // },
    {
      label: 'Country Code',
      id: 'countryCode',
      value: userDetails?.countryCode || '',
    },
    // {
    //   label: 'Phone Number',
    //   id: 'phonenumber',
    //   value: userDetails?.Phonenumber || '',
    // },
    {
      label: 'Location',
      id: 'location',
      value: userDetails?.location || '',
    },
    {
      label: 'Status',
      id: 'status',
      value: userDetails?.status || '',
    },
    {
      label: 'Facebook',
      id: 'facebook',
      value: userDetails?.socialLinks?.facebook || '',
      icon:facebook
    },
    {
      label: 'WhatsApp',
      id: 'whatsapp',
      value: userDetails?.socialLinks?.whatsApp || '',
      icon:whatsapp
    },
    {
      label: 'Twitter',
      id: 'twitter',
      value: userDetails?.socialLinks?.twitter || 'null',
      icon:twitter
    },
    {
      label: 'LinkedIn',
      id: 'linkedin',
      value: userDetails?.socialLinks?.linkedin || 'null',
      icon:linkedin
    },

  ];

  return (
    <div className=" w-[50%] mx-auto ">
      <div className=" ">
        <div className="card bg-white !shadow-lg p-10 rounded-[10px]">
          <h3 className="font-semibold text-primary text-[20px] mb-4 underline capitalize">
             User Detail
          </h3>
          <div className="text-center">
            {
              <img
                src={`${BaseUrl_API}${userDetails?.Profile_pic}`}
                alt=""
                className="w-full max-w-[200px] aspect-square mx-auto rounded-[100%]"
              />
            }
          </div>
      
          {formFields?.map((field, index) => (
        <ul className="grid grid-cols-1 sm:grid-cols-2 mb-2" key={index}>
          <li className="">
            <h4 className="text-[#333] text-[16px] font-medium">{field.label}</h4>
          </li>
          <li className="">
          {field.value.startsWith('http') ? (
              <a href={field.value} className="text-blue-500 underline text-[14px] font-medium capitalize sm:text-right text-end">
                <span className='float-right'>
                {field.value.startsWith('http')&&  <img src={field.icon} alt="" className='w-full max-w-[35px] h-[35px] object-contain ' /> }  

                </span>
              </a>
            ) : (
            
              <h5 className="text-[#333] text-[14px] font-medium capitalize sm:text-right">
             {field.value}
              </h5>
            )}
          </li>
        </ul>
      ))}
        </div>
        <div className="w-full my-5">
        <button
          type="button"
          onClick={() => setIs_view(false)}
          className="bg-primary text-white px-4 py-2 rounded-md"
        >
          Go to Back
        </button>
      </div>
      </div>
     
    </div>
  );
}

export default React.memo(ViewDetails);
