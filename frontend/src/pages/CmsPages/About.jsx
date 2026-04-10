
import React, { useEffect, useState } from 'react';
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { CKEditor } from "@ckeditor/ckeditor5-react";

import { toast } from 'react-toastify';
import axios from 'axios';
// import getAxiosInstance from '../../redux/axiosConfig/axios.config';
import { useDispatch, useSelector } from 'react-redux';
import { fetchData } from '../../utils/thunkApis';
import CmsComp from '../../components/cmsComp/Cms';
import DefaultLayout from '../../layout/DefaultLayout';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';

function Abouts() {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.cms?.CMS_edit);
 
  const [abouts, setAbouts] = useState({
    title: '',
    content: ''
  });
  useEffect(() => {
    if (data && data.length > 0) {
      const aboutsData = data.find(element => element.type === 3);
      if (aboutsData) {
        setAbouts({
          title: aboutsData.title,
          content: aboutsData.content,
          id :aboutsData.id
        });
    
      }
    }
  }, [data]); 
 
  useEffect(() => {
    if (!data) {
      dispatch(fetchData());
    }
  }, [data, dispatch])

  return (
 <>
 <DefaultLayout>
 <Breadcrumb pageName="About us " />
 <CmsComp setAbouts={setAbouts} abouts={abouts} pageTitle="About us Edit"/>
 </DefaultLayout>
  

 </>

  );
}

export default Abouts;
