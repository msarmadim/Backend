import React, { useState } from 'react';
import DefaultLayout from '../../layout/DefaultLayout';
import InputFileUpload from '../../components/fileUploadButton/fileUpload';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import getAxiosInstance from '../../utils/axios.config';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';

const AddPost = () => {
  const [imageSrc, setImageSrc] = useState(null);
  const [postTitle, setPostTitle] = useState('');
  let adminDetail = localStorage.getItem('adminProfile');
  const navigate=useNavigate()
  const createPost = async (e) => {
    e.preventDefault();
    try {
      if (!postTitle && !imageSrc) {
        alert('fields require');
      }
      let id = JSON.parse(adminDetail)?.data?._id;
  
      const respose = await getAxiosInstance().post('/createpost', {
        UserId: id,
        post_image: imageSrc,
        title: postTitle,
      });
      console.log(respose);
      if (respose.status === 201) {
        toast.success(respose.data.message);
        navigate('/admin_post')
        
      }
    } catch (error) {
      toast.success(error.message);
    }
  };
  return (
    <DefaultLayout>
       <Breadcrumb pageName="Create Post" />
      <div className="addpost bg-white p-3 rounded-[5px]">
        <div>
          <form>
            <div className="flex flex-col">
              <label htmlFor="title">Add Title</label>
              <input
                type="text"
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                placeholder="Enter post title...."
                className="p-2 rounded-[5px] my-2 "
              />
            </div>
          </form>
        </div>
        <div className="my-3 ">
          <InputFileUpload setImageSrc={setImageSrc} imageSrc={imageSrc} />
          <div className="show_image">{/* <img src={} alt="" /> */}</div>
        </div>
        <div>
          <button
            onClick={createPost}
            className="btn btn-primary bg-black text-white rounded-[10px] p-2 my-2"
          >
            Add Post
          </button>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default AddPost;
