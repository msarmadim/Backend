import React, { useEffect, useState } from 'react'
import TableMui from '../../components/Tables/tables'
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useMemo} from 'react';
import getAxiosInstance from '../../utils/axios.config';

import DefaultLayout from '../../layout/DefaultLayout';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';
import MUIDataTable from 'mui-datatables';
import { makeStyles } from '@mui/styles';
import Avatar from '@mui/material/Avatar';
import { BaseUrl_API } from '../../utils/baseUrl';
import { useNavigate } from 'react-router-dom';
import { ViewPostDetails } from '../../components/viewPostDetails/viewDetails';
  
 const AdminPosts = () => {
   const post_data = useSelector(state => state.cms.data);
   const data1 = useMemo(() => post_data, [post_data]);
   const [data, setData] = useState([]);

const navigate=useNavigate()

const admin_post=async()=>{
    
    try {
        const userId = JSON.parse(localStorage.getItem("adminProfile"))?.data?._id
        
        const respose=await getAxiosInstance().get(`/get_admin_post`)
       console.log(respose?.data,"oipopo")
       setData(respose?.data?.data)
    } catch (error) {
        console.log(error,"erroradmin")
    }
}




  useEffect(() => {
    admin_post()

  }, [data1]);

  return (
    <DefaultLayout>
         <Breadcrumb pageName="Admin Post" />
         <button className='btn btn-primary bg-black text-white rounded-[10px] p-2'
              onClick={() => navigate("/create_post")}
              style={{
                width: "10%", marginLeft: "85%",
                marginBottom: "25px"
              }} >Add+</button>
         <TableMui data={data} />
    
     
    </DefaultLayout>
   
  )
}
export default React.memo(AdminPosts) 
