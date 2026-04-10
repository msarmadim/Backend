import React, { useEffect, useMemo, useState } from 'react';
import Breadcrumb from '../components/Breadcrumbs/Breadcrumb';
import { useDispatch, useSelector } from 'react-redux';
import getAxiosInstance from '../utils/axios.config';
import { TiContacts } from 'react-icons/ti';
import { IoMdPhotos } from 'react-icons/io';
import { MdOutlineReport } from 'react-icons/md';
import { FaRegUser } from 'react-icons/fa';
import { BiBadgeCheck } from "react-icons/bi";
import { useNavigate } from 'react-router-dom';
import { ChartComponent } from '../components/chartMui/chartMui';
import { Get_user_of_month } from '../utils/thunkApis';
import {HorizontalBars} from "../components/BarChart/HorizontalBars"
const DashboardBox = ({ icon, label, value, pathName }) => {
  const navigate = useNavigate()
  const style = {
    shadow: 'shadow-[rgba(50,50,93,0.25)_0px_2px_5px_-1px,rgba(0,0,0,0.3)_0px_1px_3px_-1px]',
  };

  return (
    <div onClick={() => navigate(`/${pathName}`)} className={`dashboard-box ${style.shadow} bg-white max-w-full w-full h-[150px] flex flex-col items-center justify-center rounded-lg shadow cursor-pointer`} >
      <div className="user_icon">{icon}</div>
      <div className="user_length">
        <h1 className="text-[17px] text-[#333] font-semibold">
          {label}: {value}
        </h1>
      </div>
    </div>
  );
};

const Dashboard_home = () => {
  const dispatch = useDispatch()
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const data = useSelector(state => state?.user?.user_of_month)
  const memodata = useMemo(() => data, [data])

  const style = {
    shadow: 'shadow-[rgba(50,50,93,0.25)_0px_0px_5px_-1px,rgba(0,0,0,0.3)_0px_0px_3px_-1px]',
  };
  const [allCount, setAllCount] = useState({});

  // Fetching data from API
  useEffect(() => {
    const get_dashboard = async () => {
      try {
        const response = await getAxiosInstance().get(`/admin/dashboard`);
        setAllCount(response?.data);
      } catch (error) {
        console.log(error);
      }
    };

    get_dashboard();
    dispatch(Get_user_of_month(selectedYear))
  }, []);
  console.log(selectedYear, "selee")
  return (
    <div>
      <Breadcrumb pageName="Dashboard" />

      <div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2  gap-4 md:gap-6 2xl:gap-7.5 ">
        <DashboardBox icon={<FaRegUser className="text-[40px] m-3 text-[#651f71]" />} label="Users" value={allCount?.userCount ? allCount.userCount : 0} pathName="users" />
        <DashboardBox icon={<IoMdPhotos className="text-[40px] m-3 text-[#008000]" />} label="Industry Types" value={allCount?.categoryCount ? allCount?.categoryCount : 0} pathName="category" />
        <DashboardBox icon={<BiBadgeCheck className="text-[40px] m-3 text-[#F08080]" />} label="Roles" value={allCount?.rolesCount ? allCount?.rolesCount : 0} pathName="roles" />
        <DashboardBox icon={<TiContacts className="text-[40px] m-3 text-[#ff8022]" />} label="Support" value={allCount?.supportCount ? allCount?.supportCount :0 } pathName="support" />
        {/* <DashboardBox icon={<MdOutlineReport className="text-[40px] m-3 text-[#ff00c6]" />} label="Reports" value={allCount?.reportCount ? allCount?.reportCount : 0} pathName="report" /> */}
      </div>
      <div className={`Chart_content bg-[#FFFFFF] shadow-[0_4px_8px_0_rgba(0,0,0,0.2),0_6px_20px_0_rgba(0,0,0,0.19)] mt-5`}>
        {/* <ChartComponent user_count={memodata} setSelectedYear={setSelectedYear} selectedYear={selectedYear} /> */}
        <HorizontalBars/>
      </div>
    </div>
  );
};

export default Dashboard_home;
