import React, { useState } from 'react';
import DefaultLayout from '../../layout/DefaultLayout';
import InputFileUpload from '../../components/fileUploadButton/fileUpload';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import getAxiosInstance from '../../utils/axios.config';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';

const AddCategory = () => {
  const [postTitle, setPostTitle] = useState('');
  const [error, setError] = useState('');
  console.log(postTitle.length,"length");
  let adminDetail = localStorage.getItem('adminProfile');
  const navigate=useNavigate()
  const createPost = async (e) => {
    e.preventDefault();
    try {
      if (!postTitle || !postTitle.trim().length) {
        setError('Industry type is required');
        return;
      }
      let id = JSON.parse(adminDetail)?.data?.id;
  
      const respose = await getAxiosInstance().post('/admin/addCategory', {
        name: postTitle,
      });
      console.log(respose);
      if (respose.status === 201) {
        toast.success(respose.data.message);
        navigate('/category')
        
      }
    } catch (error) {
      toast.success(error.message);
    }
  };
  return (
    <DefaultLayout>
       <Breadcrumb pageName="Create Industry Type" />
      <div className="addpost bg-white p-3 rounded-[5px] shadow-[0_4px_8px_0_rgba(0,0,0,0.2),0_6px_20px_0_rgba(0,0,0,0.19)]">
        <div>
          <form>
            <div className="flex flex-col">
              <label htmlFor="title">Create Industry Type</label>
              <input
                type="text"
                value={postTitle}
                onChange={(e) => [setPostTitle(e.target.value),setError('')]}
                placeholder="Enter industry type title...."
                className="p-2 rounded-[5px] my-2 "
              />
            </div>
            {error && <span className='text-red-700 pl-[7px]'>{error}</span>}
          </form>
        </div>
        
        <div>
          <button
            onClick={createPost}
            className="btn btn-primary bg-black text-white rounded-[10px] p-2 my-2"
          >
            Add 
          </button>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default AddCategory;
