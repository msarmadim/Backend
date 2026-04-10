import { useEffect, useState } from 'react';
import {useNavigate} from 'react-router-dom'
import { toast } from 'react-toastify';

import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import getAxiosInstance from '../../utils/axios.config';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  borderRadius: 2
};

const FormModal = ({ state, close, data, type ,fetch }) => {

const navigate = useNavigate()

  const [formData, setformData] = useState({
    id: data.id,
    name: data.name
  })

  const [error,setError] = useState('')

  useEffect(() => {
    setformData({
      id: data.id,
      name: data.name
    })
  }, [state])



  async function handleSubmit(e) {
    e.preventDefault();

    try {
      if (formData.name == '' || !formData.name.trim().length) {
        setError('Field is required');
        return;
      }
      let api_url='';
      if(type == 1){
        api_url = `/admin/updateCategory/${formData.id}`
      }else if (type == 2){
        api_url = `/admin/updateRole/${formData.id}`
      }else if (type == 3){
        api_url = `/admin/updateSafety/${formData.id}`
      } else{
        api_url = `/admin/updateDelay/${formData.id}`
      }

      const response = await getAxiosInstance().put(api_url, {
        name: formData.name
      });


      console.log(response, 'response');
      if (response?.data) {
        close()
        setTimeout(() => {
          let url = ''
          if(type == 1){
            url = '/category'
          }else if(type == 2){
            url = '/roles'
          }else if (type == 3){
            url = '/safety_checks'
          } else{
            url = '/delay_checks'
          }
          navigate(url);
          console.log(response);
          toast.success(response?.data.message);
          fetch()
        }, 1000);

      }
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <div>
        <Modal
          open={state}
          onClose={close}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style}>

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="mb-2.5 block font-medium text-black dark:text-white">
                  Name
                </label>
                <div className="relative">
                  <input
                    type="name"
                    value={formData.name}
                    onChange={(e) => [setformData({ ...formData, name: e.target.value }),setError('')]}
                    name="name"
                    placeholder="Enter Your Name..."
                    className="w-full rounded-lg border h-[45px]  text-black border-stroke bg-white py-4 pl-6 pr-10 outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                  />

                </div>
                {error && <span className='text-red-700 pl-[7px]'>{error}</span>}
              </div>


              <div className="mb-5">
                <input
                  type="submit"
                  value="Update"
                  className="w-full p-[5px] cursor-pointer rounded-lg border border-[#035C00] bg-[#035C00]  text-white transition hover:bg-opacity-90 font-semibold"
                />
              </div>


            </form>
          </Box>
        </Modal>
    </div>
  );
};

export default FormModal;
