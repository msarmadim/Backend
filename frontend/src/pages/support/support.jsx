import React, { useEffect, useState } from 'react'
import DefaultLayout from '../../layout/DefaultLayout';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { get_support } from '../../utils/thunkApis';
import MUIDataTable from 'mui-datatables';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import Fab from "@mui/material/Fab";
export const Support = () => {
    const router = useNavigate()
    const dispatch=useDispatch()
    const support=useSelector(state=>state.support.support)
const columns=[
    {
        name: 'serialNumber',
        label: 'S.No.',
        options: {
          filter: false,
          sort: true,
        },
      },
      {
        name: 'name',
        label: 'Name',
        options: {
          filter: false,
          sort: true,
        },
      },
      {
        name: 'email',
        label: 'email',
        options: {
          filter: false,
          sort: true,
        },
      },
      {
        name: 'phone',
        label: 'Phone ',
        options: {
          filter: false,
          sort: true,
        },
      },
      {
        name: 'message',
        label: 'Message',
        options: {
          filter: false,
          sort: true,
        },
      },

      {
        name: "action",
        label: "View details",
        options: {
          filter: true,
          sort: false,
          customBodyRender: (value, tableMeta) => {
          
            return (
              <div>
                <Fab
                  size="small"
                  color="success"
                  aria-label="add"
                  sx={{ marginRight: "4px" }}
                  onClick={()=> router(`/supportView/${supportData[tableMeta.rowData[0] - 1]['id']}`)}
                >
                  <RemoveRedEyeOutlinedIcon />
                </Fab>
              </div>
            );
          },
        },
      },
      
]
    


 useEffect(()=>{
    dispatch(get_support())
 },[])
 const supportData = support?.map((item, index) => ({
    ...item,
    serialNumber: index + 1,
    message:`${item.message.slice(0,20)}...`
  }));

  const options = {
    download: false, 
    print: false, 
    sort: false,
    selectableRows: false, 
    filter: false, 
    search: true ,
    viewColumns: false,
    responsive: "scroll",
  };
  return (
    <DefaultLayout>
      <Breadcrumb   pageName={"Support"} showBackLink={true}/>
        <div>
        <MUIDataTable
                title={''}
                data={supportData}
                columns={columns}
                options={{...options}}
               
              />
        </div>
        </DefaultLayout>
  )
}
