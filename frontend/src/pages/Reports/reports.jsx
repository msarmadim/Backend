import React, { useState, useEffect } from 'react';
import MUIDataTable from 'mui-datatables';
import { Switch } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import DeleteIcon from '@mui/icons-material/Delete';
import Fab from '@mui/material/Fab';
import EditIcon from '@mui/icons-material/Edit';
import Avatar from '@mui/material/Avatar';
import getAxiosInstance from '../../utils/axios.config';

import { useMemo } from 'react';
import { useTheme } from '@emotion/react';
import DefaultLayout from '../../layout/DefaultLayout';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';
import { BaseUrl_API } from '../../utils/baseUrl';

const useStyles = makeStyles({
  root: {
    backgroundColor: "#4B5563", // Tailwind CSS dark:bg-boxdark
  },
  row: {
    "&.MuiTableRow-root": {
      backgroundColor: "#4B5563", // Tailwind CSS dark:bg-boxdark
    },
  },
  tableHead: {
    "& .MuiTableHead-root": {
      backgroundColor: "#4B5563 !important", // Tailwind CSS dark:bg-boxdark
    },
  },
});


const Reports = () => {
  const navigate = useNavigate();
  const classes = useStyles();
const [data,setdata]=useState()

  const fetch_report_data = async () => {
    try {
      const response = await getAxiosInstance().get(`/get_report`);
        console.log(response?.data?.repot_data,"report")
        let res_data=response?.data?.repot_data
        setdata(res_data)
    } catch (error) {
      console.error('Error:', error);
    }
  };



  useEffect(()=>{
  fetch_report_data()
  },[])


  const columns = [
    {
      name: 'serialNumber',
      label: 'S.No.',
      options: {
        filter: false,
        sort: true,
      },
    },
    {
      name: 'image',
      label: 'POST IMAGE',
      options: {
        filter: false,
        sort: false,
        customBodyRender: (value) => {
         
          return (
            <Avatar
              alt="Remy Sharp"
              src={`${BaseUrl_API}${value}`}
              sx={{ width: 56, height: 56 }}
            />
          );
        },
      },
    },
  
  
    {
        name: 'title',
        label: 'Title',
  
        options: {
          filter: false,
          sort: true,
        },
      },
      {
        name: 'name',
        label: 'Report By',
  
        options: {
          filter: false,
          sort: true,
        },
      },
      {
        name: 'reason',
        label: 'Reason',
        options: {
          filter: true,
          sort: false,
          className: classes.centeredCell,
        },
      },
      {
        name: 'reporting_id',
        label: 'View Report',
        options: {
          filter: false,
          sort: false,
          customBodyRender: (value, tableMeta) => {
        // console.log(value,"pp")
            return (
              <div>
                <Fab
                  size="small"
                  color="success"
                  aria-label="add"
                  sx={{ marginRight: "4px" }}
                  onClick={()=>navigate(`/view_report/${value}`)}
                >
                  <RemoveRedEyeOutlinedIcon />
                </Fab>
              </div>
            );
          },
        },
      },

  ];

  const options = {
    download: false, 
    print: false, 
    sort: true,
    selectableRows: false, 
    filter: false, 
    search: true ,
    viewColumns: false
  };

  const modifiedData = data && data?.map((item, index) => ({
    ...item,
    serialNumber: index + 1,
    reason:`${item?.reason.slice(0,30)}...`,
    name:item?.reporting_user[0]['FirstName'],
    title:`${item?.reported_post[0]['title'].slice(0,30)}...`,
    image:item?.reported_post[0]["post_image"],
    reporting_id:item?.reportingUserId
  }));
  console.log(modifiedData,"modifiedData333")

  return (
    <DefaultLayout>
        <Breadcrumb pageName="Report" />
      <div className="app-content content  ">
        <div className="content-overlay" />
        <div className="header-navbar-shadow" />
        <div className="content-wrapper container-xxl p-0">
          <div className="content-header row">
            <div className="content-header-left col-md-9 col-12 mb-2">
              <div className="row breadcrumbs-top">
                <div className="col-12">
                  <h2 className="content-header-title float-start mb-0">
                    Users Report
                  </h2>
                </div>
              </div>
            </div>
          </div>
          <section className="section">
            {/* <button className='btn btn-primary'
              onClick={() => router("/Createuser")}
              style={{
                width: "10%", marginLeft: "85%",
                marginBottom: "25px"
              }}>Add+</button> */}
          
              <MUIDataTable
                title={'User Report List'}
                data={modifiedData}
                columns={columns}
                options={{...options, }}
               
              />
      
          </section>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default React.memo(Reports);
