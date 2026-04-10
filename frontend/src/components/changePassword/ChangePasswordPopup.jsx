import React, { useState } from 'react';
import './syle.css';
import DefaultLayout from '../../layout/DefaultLayout';
import getAxiosInstance from '../../utils/axios.config';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import logo from '../../images/logo.png'
// import { IoMdEyeOff } from "react-icons/io";
const ChangePasswordPopup = () => {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // const [showPassword,setShowPassword]=useState('password')

  const { id } = useParams();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };


  // show password
  const ShowPassword = () => {

  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!formData) {
        alert('All fields require');
      }
      const response = await getAxiosInstance().post(
        `/admin/changePassword/${id}`,
        formData,
      );

      toast.success(response?.data.message)
      setFormData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      })
    } catch (error) {
      toast.error(error.response.data);
      console.log(error.response.data);
      setFormData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      })
    }

  };

  return (
    <DefaultLayout>
      <div className="mainDiv">
        <div className="cardStyle">
          <form onSubmit={handleSubmit} name="signupForm" id="signupForm">
            <div className='logo flex justify-center '>
              {/* <img src={logo} alt="logo" className='w-[100%] max-w-[150px]' /> */}

            </div>
            <div className="text-center">
              <p>Change Password</p>
            </div>
            <div className="inputDiv">
              <label className="inputLabel" htmlFor="currentpassword">
                Current Password
              </label>
              <input
                type="password"
                id="currentpassword"
                name="currentPassword"
                placeholder="Enter current password.."
                value={formData.currentPassword}
                onChange={handleChange}
                required
                className='rounded'
              />
              {/* <span>{<IoMdEyeOff />}</span> */}
            </div>
            <div className="inputDiv ">

              <label className="inputLabel" htmlFor="password">
                New Password
              </label>
              <input
                type="password"
                id="password"
                name="newPassword"
                placeholder="Enter new password.."
                value={formData.newPassword}
                onChange={handleChange}
                required
                className='rounded'
              />
              {/* <span>{<IoMdEyeOff />}</span> */}
            </div>
            <div className="inputDiv ">
              <label className="inputLabel" htmlFor="confirmPassword">
                Confirm Password
              </label>
              <input
                className='relative rounded'
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder='Enter confirm password..'
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
              {/* <div className='absolute  top-0'>{<IoMdEyeOff />}</div> */}
            </div>
            <div className="buttonWrapper ">
              <input
                type="submit"
                id="submitButton"
                value="Change Password"
                className="submitButton  !bg-[#035C00]  rounded"
              />
                {/* <span id="loader"></span> */}
            </div>
          </form>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default ChangePasswordPopup;
