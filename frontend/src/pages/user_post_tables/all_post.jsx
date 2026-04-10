import React, { useEffect, useState } from 'react'
import TableMui from '../../components/Tables/tables'
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useMemo} from 'react';
import getAxiosInstance from '../../utils/axios.config';
// import { Get_user_post } from '../../utils/thunkApis';
import DefaultLayout from '../../layout/DefaultLayout';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';
 const AllPost = () => {
   const post_data = useSelector(state => state.cms.data);
   const data1 = useMemo(() => post_data, [post_data]);
   const [data, setData] = useState([]);

  // const dispatch = useDispatch();
  // const post_data1 = useSelector(state => state.cms.user_post);
  // const { id } = useParams();
  // const data2 = useMemo(() => post_data1, [post_data1]);
// const [toggle,setToggle]=useState(false)
console.log(data1,"opopo")

  useEffect(() => {
    setData(data1);
  }, [data1]);

  return (
    <DefaultLayout>
         <Breadcrumb pageName="All Post" />
         <TableMui data={data} />
    </DefaultLayout>
   
  )
}
export default React.memo(AllPost) 
