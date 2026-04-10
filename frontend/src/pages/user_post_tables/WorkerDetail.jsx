import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types';
import SwipeableViews from 'react-swipeable-views';
import { useTheme } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import DefaultLayout from '../../layout/DefaultLayout';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';
import UserOne from '../../images/user_icon.png';
import getAxiosInstance from '../../utils/axios.config';
import { BaseUrl, BaseUrl_API } from '../../utils/baseUrl';
import MUIDataTable from 'mui-datatables';
import Fab from '@mui/material/Fab';
import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';




export default function WorkerDetail() {
  const router = useNavigate();
  const theme = useTheme();
  const [value, setValue] = useState(0);
  const [is_view, setIs_view] = useState(false);
  const [userDetails, setUserDetails] = useState({
    user: {}
  });

 
  const { id } = useParams()

  const fetchDetails = async () => {
    try {
      const response = await getAxiosInstance().get(`/admin/workerDetail/${id}`);
      const data = response?.data;
      setUserDetails({ user: data?.data });
    } catch (error) {
      console.error('Error fetching user data:' , error);
    }
  };

  useEffect(() => {
    fetchDetails();
  },[]);


  console.log(userDetails,"JJJJJ");


  const formFields = [
    {
      label: 'Name',
      id: 'name',
      value: userDetails?.user.first_name || '',

    },
    {
      label: 'E-mail',
      id: 'email',
      value: userDetails?.user.email || '',
    },
    {
      label: 'Phone Number',
      id: 'phonenumber',
      value: userDetails?.user.phone_number || '',
    },
    {
      label: 'Company Name',
      id: 'company_name',
      value: userDetails?.user.company_name || '',
    },
    {
      label: 'Location',
      id: 'location',
      value: userDetails?.location || "India",
    },
    {
      label: 'Status',
      id: 'status',
      value: userDetails?.status || 'Active',
    },
  ];




  return (
    <DefaultLayout>
      <div className="addpost bg-white p-3 rounded-[5px] shadow-[0_4px_8px_0_rgba(0,0,0,0.2),0_6px_20px_0_rgba(0,0,0,0.19)]">
      <Breadcrumb pageName={'Worker Detail'} showBackLink={true} />

              <div className="flex md:flex-row flex-col mt-5">
                <div>
                  {
                    <img
                      src={userDetails.user.image ? `${BaseUrl_API}/images/${userDetails?.user?.image}` : UserOne}
                      alt=""
                      className="w-full max-w-[200px] min-w-[200px] h-[200px]   rounded-[100%]"
                    />
                  }
                </div>
                <div className="md:w-2/3 md:ml-15">
                  {formFields.map((field, index) => (
                    <div className="mb-4 flex sm:items-center items-start justify-between flex-col sm:flex-row" key={index}>
                      <label className="block text-gray-700 w-full max-w-[150px]  font-bold mb-2 text-black">
                        {field.label}
                      </label>
                      <p className="text-gray-700 max-w-[100%] w-full  text-black border-[#ddd] w-[80%] border rounded-[5px] p-[5px]">
                        {field.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
    </DefaultLayout>

  );
}