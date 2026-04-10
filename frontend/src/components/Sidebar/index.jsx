import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { IoMdBookmarks, IoMdHelpCircleOutline, IoMdPhotos } from 'react-icons/io';
import { VscDebugBreakpointUnsupported } from 'react-icons/vsc';
import { MdOutlineReportGmailerrorred } from 'react-icons/md';
import { FcAbout } from 'react-icons/fc';
import { MdOutlinePrivacyTip } from 'react-icons/md';
// import { HiOutlineDocumentRemove } from 'react-icons/hi';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';

import { IoMdBook } from "react-icons/io";
import {
  Calendar_svg,
  Dashboard_svg,
  Tables_svg,
  Ui_Element_svg_top_down_arrow,
} from '../sidebarSvg/allSvg';

import { FaRegUser, logo,logo1 ,IoMdBookmark, FaRegUserCircle,BiCategory} from '../react_icons/Icons';

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation();
  const { pathname } = location;

  const trigger = useRef(null);
  const sidebar = useRef(null);

  // const storedSidebarExpanded = localStorage.getItem('sidebar-expanded');
  // const [sidebarExpanded, setSidebarExpanded] = useState(false);

  // close on click outside
  useEffect(() => {
    const clickHandler = ({ target }) => {
      if (!sidebar.current || !trigger.current) return;
      if (
        !sidebarOpen ||
        sidebar.current.contains(target) ||
        trigger.current.contains(target)
      )
        return;
      setSidebarOpen(false);
    };
    document.addEventListener('click', clickHandler);
    return () => document.removeEventListener('click', clickHandler);
  });

  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setOpen(!open);
  };

  // close if the esc key is pressed
  useEffect(() => {
    const keyHandler = ({ keyCode }) => {
      if (!sidebarOpen || keyCode !== 27) return;
      setSidebarOpen(false);
    };
    document.addEventListener('keydown', keyHandler);
    return () => document.removeEventListener('keydown', keyHandler);
  });

  // useEffect(() => {
  //   localStorage.setItem('sidebar-expanded', sidebarExpanded.toString());
  //   if (sidebarExpanded) {
  //     document.querySelector('body')?.classList.add('sidebar-expanded');
  //   } else {
  //     document.querySelector('body')?.classList.remove('sidebar-expanded');
  //   }
  // }, [sidebarExpanded]);

  return (
    <aside
      ref={sidebar}

      className={`absolute left-0 top-0 z-9999 shadow-aside flex h-screen w-72.5 flex-col overflow-y-hidden bg-white duration-300 ease-linear dark:bg-boxdark lg:static lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* <!-- SIDEBAR HEADER --> */}
      <div className="flex items-center justify-between gap-2 px-6 pt-5.5 lg:pt-6.5">
        <NavLink to="/dashboard">
          {/* <img src={Logo} alt="Logo" /> */}
          <img src={logo1} alt="" className='w-[100%] max-w-[200px]' />
        </NavLink>

        <button
          ref={trigger}
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-controls="sidebar"
          aria-expanded={sidebarOpen}
          className="block lg:hidden"
        >
          <svg
            className="fill-current"
            width="20"
            height="18"
            viewBox="0 0 20 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19 8.175H2.98748L9.36248 1.6875C9.69998 1.35 9.69998 0.825 9.36248 0.4875C9.02498 0.15 8.49998 0.15 8.16248 0.4875L0.399976 8.3625C0.0624756 8.7 0.0624756 9.225 0.399976 9.5625L8.16248 17.4375C8.31248 17.5875 8.53748 17.7 8.76248 17.7C8.98748 17.7 9.17498 17.625 9.36248 17.475C9.69998 17.1375 9.69998 16.6125 9.36248 16.275L3.02498 9.8625H19C19.45 9.8625 19.825 9.4875 19.825 9.0375C19.825 8.55 19.45 8.175 19 8.175Z"
              fill=""
            />
          </svg>
        </button>
      </div>
      {/* <!-- SIDEBAR HEADER --> */}

      <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
        {/* <!-- Sidebar Menu --> */}
        <nav className="py-4 px-4 lg:mt-2 lg:px-6">
          {/* <!-- Menu Group --> */}
          <div>
            <h3 className="mb-4 ml-4 text-sm font-semibold text-[#000]">
              MENU
            </h3>

            <ul className="mb-6 flex flex-col gap-1.5">
              {/* <!-- Menu Item Dashboard --> */}

              <li>
                <NavLink
                  to="/Dashboard"
                  className={`group  relative flex items-center gap-2.5 rounded-[8px] py-2 px-4 font-medium text-[#888] hover:text-[#fff] duration-300 ease-in-out hover:bg-[#035C00] dark:hover:bg-meta-4 ${
                    pathname.includes('dashboard') &&
                    'bg-[#035C00] text-white dark:bg-meta-4'
                  }`}
                >
                  <Dashboard_svg  className="!text-[20px] font-bold"/>
                  Dashboard
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/users"
                  className={`group relative flex items-center gap-2.5 rounded-[8px] py-2 px-4 font-medium text-[#888] hover:text-[#fff] duration-300 ease-in-out hover:bg-[#035C00] dark:hover:bg-meta-4 ${
                    pathname.includes('users') && 'bg-[#035C00] text-white dark:bg-meta-4'
                  }`}
                >
                  <FaRegUser className='!text-[20px] font-bold' />
                  Users
                </NavLink>
              </li>


              <li>
                <NavLink
                  to="/category"
                  className={`group relative flex items-center gap-2.5 rounded-[8px] py-2 px-4 font-medium text-[#888] hover:text-[#fff] duration-300 ease-in-out hover:bg-[#035C00] dark:hover:bg-meta-4 ${
                    pathname.includes('category') && 'bg-[#035C00] text-white dark:bg-meta-4'
                  }`}
                >
                  <BiCategory className='!text-[20px] font-bold' />
                  Industry Types
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/roles"
                  className={`group relative flex items-center gap-2.5 rounded-[8px] py-2 px-4 font-medium text-[#888] hover:text-[#fff] duration-300 ease-in-out hover:bg-[#035C00] dark:hover:bg-meta-4 ${
                    pathname.includes('role') && 'bg-[#035C00] text-white dark:bg-meta-4'
                  }`}
                >
                  <BiCategory className='!text-[20px] font-bold' />
                  Roles
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/safety_checks"
                  className={`group relative flex items-center gap-2.5 rounded-[8px] py-2 px-4 font-medium text-[#888] hover:text-[#fff] duration-300 ease-in-out hover:bg-[#035C00] dark:hover:bg-meta-4 ${
                    pathname.includes('safety') && 'bg-[#035C00] text-white dark:bg-meta-4'
                  }`}
                >
                  <BiCategory className='!text-[20px] font-bold' />
                  Safety Checks
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/delay_checks"
                  className={`group relative flex items-center gap-2.5 rounded-[8px] py-2 px-4 font-medium text-[#888] hover:text-[#fff] duration-300 ease-in-out hover:bg-[#035C00] dark:hover:bg-meta-4 ${
                    pathname.includes('delay') && 'bg-[#035C00] text-white dark:bg-meta-4'
                  }`}
                >
                  <BiCategory className='!text-[20px] font-bold' />
                  Delay Checks
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/Termsconditions_edit"
                  className={`group relative  flex items-center gap-[5px] rounded-[8px] py-2 pl-[15px] font-medium text-[#888] hover:text-[#fff] duration-300 ease-in-out hover:bg-[#035C00] dark:hover:bg-meta-4 ${
                    pathname.includes('Termsconditions_edit') &&
                    'bg-[#035C00] text-white dark:bg-meta-4'
                  }`}
                >
                  <IoMdBook className="text-[21px]" />
                  Terms & Conditions
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/abouts_edit"
                  className={`group relative  flex items-center gap-[5px] rounded-[8px] py-2 pl-[15px] font-medium text-[#888] hover:text-[#fff] duration-300 ease-in-out hover:bg-[#035C00] dark:hover:bg-meta-4 ${
                    pathname.includes('abouts_edit') &&
                    'bg-[#035C00] text-white dark:bg-meta-4'
                  }`}
                >
                  <IoMdBookmarks className="text-[21px] " />
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/privacy_edit"
                  className={`group px-4  relative flex items-center gap-[5px] rounded-[8px] py-2 font-medium text-[#888] hover:text-[#fff] duration-300 ease-in-out hover:bg-[#035C00] dark:hover:bg-meta-4 ${
                    pathname.includes('privacy_edit') &&
                    'bg-[#035C00] text-white dark:bg-meta-4'
                  }`}
                >
                  <MdOutlinePrivacyTip className="text-[21px]" />
                  Privacy Policy
                </NavLink>
              </li>
              

              <li>
                <NavLink
                  to="/support"
                  className={`group relative flex items-center gap-[5px] rounded-[8px] py-2 px-[10px] font-medium text-[#888] hover:text-[#fff] duration-300 ease-in-out hover:bg-[#035C00] dark:hover:bg-meta-4 ${
                    pathname.includes('support') && 'bg-[#035C00] text-white dark:bg-meta-4'
                  }`}
                >
                  <VscDebugBreakpointUnsupported className="text-[31px]" />
                  Support
                </NavLink>
              </li>
             
             
            </ul>
          </div>

          {/* <!-- Others Group --> */}
          <div>
          
            {/* <ul>
             
              <li>
                <NavLink
                  to="/report"
                  className={`group relative my-2 flex items-center gap-2.5 rounded-[8px] py-2 px-4 font-medium text-[#888] hover:text-[#fff] duration-300 ease-in-out hover:bg-[#035C00] dark:hover:bg-meta-4 ${
                    pathname.includes('report') && 'bg-[#035C00] text-white dark:bg-meta-4'
                  }`}
                >
                  <MdOutlineReportGmailerrorred className="text-[21px]" />
                  Reports
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/support"
                  className={`group relative my-2 flex items-center gap-[5px] rounded-[8px] py-2 px-[10px] font-medium text-[#888] hover:text-[#fff] duration-300 ease-in-out hover:bg-[#035C00] dark:hover:bg-meta-4 ${
                    pathname.includes('support') && 'bg-[#035C00] text-white dark:bg-meta-4'
                  }`}
                >
                  <VscDebugBreakpointUnsupported className="text-[31px]" />
                  Support
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/help"
                  className={`group relative my-2 flex items-center gap-2.5 rounded-[8px] py-2 px-4 font-medium text-[#888] hover:text-[#fff] duration-300 ease-in-out hover:bg-[#035C00] dark:hover:bg-meta-4 ${
                    pathname.includes('help') && 'bg-[#035C00] text-white dark:bg-meta-4'
                  }`}
                >
                  <IoMdHelpCircleOutline className="text-[21px]" />
                  Help Us
                </NavLink>
              </li>
            </ul> */}
          </div>
        </nav>
        {/* <!-- Sidebar Menu --> */}
      </div>
    </aside>
  );
};

export default Sidebar;
