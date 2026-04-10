import React, { useState } from 'react';
import LogoDark from '../../images/logo/logo-dark.svg';

import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import getAxiosInstance from '../../utils/axios.config';
import { fetchData } from '../../utils/thunkApis';
import { useDispatch } from 'react-redux';
import logo from '../../images/logo.png';
import logbg from '../../images/login_bh.jpg';

import {
  Google_svg,
  Input_email_svg,
  Mobile_svg_signin,
  Password_svg,
} from '../../components/sidebarSvg/allSvg';
import ToastComponent from '../../components/toastComp/toast';

const SignIn = () => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [isOpen, setIsOpen] = useState(false);
  const [loginMessage, setLoginMessage] = useState()

  const navigate = useNavigate();
  const [error, setError] = useState({
    email: '',
    password: '',
  });


  async function handleSubmit(e) {
    e.preventDefault();

    if (!email.trim()) {
      setError((prevError) => ({
        ...prevError,
        email: 'Email is required',
      }));
      return;
    }

    if (!password.trim()) {
      setError((prevError) => ({
        ...prevError,
        password: 'Password is required',
      }));
      return;
    }
    try {

      const response = await getAxiosInstance().post('/admin/login', {
        email,
        password,
      });

      console.log(response, 'response');
      if (response?.data) {
        
        localStorage.setItem('adminProfile', JSON.stringify(response?.data));
        dispatch(fetchData());
        setTimeout(() => {
          navigate('/Dashboard');
          toast.success(response?.data.message);
        }, 1000);

      }
    } catch (error) {
      setIsOpen(true)
      setTimeout(() => {
        setIsOpen(false)
      }, 1000);
      console.log(error);
      toast.error(error.response.data.error);
    }
  }

  console.log(error);

  return (
    <>
      <div style={{ backgroundImage: `url(${logbg}) ` }} className="min-h-screen flex justify-center items-center rounded-sm border   border-stroke bg-center bg-cover bg-no-repeat shadow-default dark:border-strokedark  dark:bg-boxdark"  >
        <div className="flex flex-wrap items-center w-full  lg:w-3/4"    >
          <div className="w-full !backdrop-blur-lg max-w-[450px] bg-[#00000000] border  rounded-[10px] border-none shadow-4 dark:border-strokedark mx-auto">
            <div className="w-full p-10">

              <img src={logo} className='max-w-[120px] w-full' alt="" />

              <h2 className="mb-9 text-2xl font-bold text-white dark:text-white sm:text-title-xl2">
                Sign In to Renofield
              </h2>

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="mb-2.5 block font-medium text-black dark:text-white">
                    Email
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => [setEmail(e.target.value),setError({email:""})]}
                      name="email"
                      placeholder="Enter Your Email..."
                      className="w-full rounded-lg border h-[45px]  text-black border-stroke bg-white py-4 pl-6 pr-10 outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    <span className="absolute right-4 top-4 text-white">
                      <Input_email_svg />
                    </span>
                    {error?.email && <span className='text-red-700 pl-[7px]'>{error?.email}</span>}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="mb-2.5 block font-medium text-black dark:text-white">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => [ setPassword(e.target.value),setError({password:""})]}
                      name="password"
                      placeholder='Enter Your Password...'
                      autoComplete="true"
                      className="w-full rounded-lg border border-stroke bg-white h-[45px] pl-6 pr-10 text-black outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    <span className="absolute right-4 top-[13px]">
                      <Password_svg />
                    </span>
                    {error?.password && <span className='text-red-700 pl-[7px]'>{error?.password}</span>}
                  </div>
                </div>

                <div className="mb-5">
                  <input
                    type="submit"
                    value="Sign In"
                    className="w-full p-[5px] cursor-pointer rounded-lg border border-[#035C00] bg-[#035C00]  text-white transition hover:bg-opacity-90 font-semibold"
                  />
                </div>

                {/* <button className="flex w-full items-center justify-center gap-3.5 rounded-lg border border-stroke bg-gray p-4 hover:bg-opacity-50 dark:border-strokedark dark:bg-meta-4 dark:hover:bg-opacity-50">
                  <span>
                    <Google_svg />
                  </span>
                  Sign in with Google
                </button> */}


              </form>
            </div>
          </div>
        </div>
      </div>
      {/* <ToastComponent message={loginMessage} isOpen={isOpen} /> */}
    </>
  );
};

export default SignIn;
