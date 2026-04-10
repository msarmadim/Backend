import * as React from 'react';
import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import getAxiosInstance from '../../utils/axios.config';


const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

export default function InputFileUpload({setImageSrc}) {
  const [imageShow,setImageShow]=React.useState('')

const uploadImage=async(e)=>{
  const file = e.target.files[0];
  setImageShow(URL.createObjectURL(file));
  try {

    const post_image = e.target.files[0];
      const form_data=new FormData()
       form_data.append('file',post_image)
      const response = await getAxiosInstance().post('/fileuploade',form_data);
   
 
      let uploaded_data=response.data?.file
      setImageSrc(uploaded_data)
  } catch (error) {
    
  }
}
  return (
 <>
 
 <Button
      component="label"
      role={undefined}
      variant="contained"
      tabIndex={-1}
      startIcon={<CloudUploadIcon />}
    >
      Upload file
      <VisuallyHiddenInput type="file" onChange={uploadImage} />
    </Button>
    <div className='my-3 shadow-1 ' >
      {imageShow?<img src={imageShow} alt="post image" className='w-[200px] h-[200px]' />:<h1 className='d-flex justify-center items-center'>No Image</h1>}
    </div>
 </>
    
  );
}