import React, { useEffect, useState } from 'react'
import TableMui from '../../components/Tables/tables'
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useMemo} from 'react';

// import { Get_user_post } from '../../utils/thunkApis';
import DefaultLayout from '../../layout/DefaultLayout';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';
import { Get_user_post } from '../../utils/thunkApis';
 const User_post = () => {
  const dispatch = useDispatch();
  const post_data = useSelector(state => state.cms.user_post);

  const { id } = useParams();
  const data1 = useMemo(() => post_data, [post_data]);

  const [data, setData] = useState([]);
console.log(data,"hjkjhkjhhhh")


  useEffect(() => {
    
    setData(data1);
  }, [data1]);

  useEffect(()=>{
    if(id){
        dispatch(Get_user_post(id))
    }
  
  },[])
  return (
    <DefaultLayout>
        <Breadcrumb pageName="User Post" />
         <TableMui data={data} />
    </DefaultLayout>
   
  )
}
export default React.memo(User_post) 
