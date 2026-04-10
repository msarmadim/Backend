import React, { useState, useEffect } from 'react';
import MUIDataTable from 'mui-datatables';
import { Switch } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import feather from 'feather-icons';
import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import DeleteIcon from '@mui/icons-material/Delete';
import Fab from '@mui/material/Fab';
import EditIcon from '@mui/icons-material/Edit';
import Avatar from '@mui/material/Avatar';
import getAxiosInstance from '../../utils/axios.config';
import { useMemo } from 'react';

import { BaseUrl_API } from '../../utils/baseUrl';
import { useDispatch } from 'react-redux';
import { Get_all_post } from '../../utils/thunkApis';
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


// console.log(getFileextname,"getFileExtension")
const Show_post = ({value}) => {
  let extname=''

  if(value){
    const parts = value?.split('.');
    const extension = parts[parts?.length - 1];
    extname= extension
  }
console.log(extname,"extoooo")
  if (extname === 'mp4' || extname === 'mov' || extname === 'avi' || extname === 'wmv') {
    return(
      
      <video className='rounded-[100%] w-[100px] h-[70px]' src={`${BaseUrl_API}${value}`} />
    );
  } else if (extname === 'jpg' || extname === 'jpeg' || extname === 'png' || extname === 'gif') {
    return (
      <Avatar
      alt="Image"
      src={`${BaseUrl_API}${value}`}
      sx={{ width: 56, height: 56 }}
    />
    )
  } else {
    return <span>{value}</span>;
  }
};

const TableMui = ({ data, setData }) => {
const navigate=useNavigate()
const dispatch =useDispatch()
  const classes = useStyles();


  const feathers = () => {
    if (feather) {
      feather.replace({
        width: 14,
        height: 14,
      });
    }
  };
  useEffect(() => {
    feathers();
  }, []);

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
      name: 'post_image',
      label: 'IMAGE',
      options: {
        filter: false,
        sort: false,
        customBodyRender: (value) => {
     
          return <Show_post value={value}/>
        },
      },
    },
    {
      name: 'name',
      label: 'User',

      options: {
        filter: false,
        sort: true,
      },
    },
    {
      name: 'title',
      label: 'Title',
      options: {
        filter: true,
        sort: false,
        className: classes.centeredCell,
      },
    },
  
 
    {
      name: 'reporting_id',
      label: 'View Post',
      options: {
        filter: false,
        sort: false,
        customBodyRender: (value, tableMeta) => {

          return (
            <div>
              <Fab
                size="small"
                color="success"
                aria-label="add"
                sx={{ marginRight: "4px" }}
                onClick={()=>navigate(`/vew_post_details/${data[tableMeta.rowData[0] - 1]["_id"]}`)}
              >
                <RemoveRedEyeOutlinedIcon />
              </Fab>
            </div>
          );
        },
      },
    },
    {
      name: 'reporting_id',
      label: 'Delete Post',
      options: {
        filter: false,
        sort: false,
        customBodyRender: (value, tableMeta) => {
          return (
            <div>
              <Fab
                size="small"
                color="secondary"
                aria-label="delete"
                sx={{ marginRight: "4px" }}
                onClick={() => handleDelete(data[tableMeta.rowData[0] - 1]["_id"])}
              >
                 <DeleteIcon />
              </Fab>
           
            </div>
          );
        },
      },
    },

  ];


  const handleDelete = async (id) => {
    console.log(id,"delete")
    try {
      const response = await getAxiosInstance().delete(`/delete_post/${id}`);
      if (response.status === 200) {
        dispatch(Get_all_post())
        toast.success("post Deleted Successfully");
        fetchData();
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const options = {
    download: false, 
    print: false, 
    sort: true,
    selectableRows: false, 
    filter: false, 
    search: true ,
    viewColumns: false
  };
  console.log(data,"data")
  const modifiedData = data?.map((item, index) => ({
    ...item,
    serialNumber: index + 1,
    name: item.user?.FirstName
  }));

  return (
    <>
      <div className="app-content content  ">
        <div className="content-overlay" />
        <div className="header-navbar-shadow" />
        <div className="content-wrapper container-xxl p-0">
          <div className="content-header row">
            
          </div>
          <section className="section">
          
          
              <MUIDataTable
             
                data={modifiedData}
                columns={columns}
                options={{...options, }}
               
              />
      
          </section>
        </div>
      </div>
    </>
  );
};

export default React.memo(TableMui);
