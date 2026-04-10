import { useEffect, useState } from 'react';
import Breadcrumb from '../components/Breadcrumbs/Breadcrumb';
import DefaultLayout from '../layout/DefaultLayout';
import getAxiosInstance from '../utils/axios.config';
import ToastComponent from '../components/toastComp/toast';
import { ToastContainer, toast } from 'react-toastify';
import { Upload_Svg } from '../components/sidebarSvg/allSvg';
import { useDispatch,useSelector } from 'react-redux';
import { Admin_get } from '../utils/thunkApis';
// import { BaseUrl_API } from '../utils/baseUrl';
import CircleImage from '../components/CircleImage/CircleImage';

const Settings = () => {
  const [adminData, setAdminData] = useState({});
  const [validate, setValidate] = useState('');
  const [imageSrc, setImageSrc] = useState(null);
  const [imageUplodData, setImageUplodData] = useState(null);
  const [CheckChanges, setCheckChanges] = useState(false);

  const dispatch = useDispatch();
  const Admin_data = useSelector((state) => state?.cms?.admin_Data);

  const [formData, setFormData] = useState({
    first_name: '',
    phone_number: '',
    last_name: '',
    email: '',
    image: '',
  });

  useEffect(() => {
    dispatch(Admin_get());
}, [dispatch]);

useEffect(() => {
    setFormData(Admin_data);
    setAdminData(Admin_data);
}, [Admin_data]);

const handleChange = async (e) => {
    const { name, value } = e.target;
    if (name === 'Phonenumber') {
      const cleanedValue = value.replace(/\D/g, '');
      setFormData((prevData) => ({
          ...prevData,
          [name]: cleanedValue,
      }));

      if (cleanedValue !== value) {
        setValidate('Only numbers are allowed');
    } else if (cleanedValue.length !== 10) {
        setValidate('Phone number must be 10 digits');
    } else {
        setValidate('');
    }
  } else {
      setFormData((prevData) => ({
          ...prevData,
          [name]: value,
      }));
  }

    setCheckChanges(true);

    if (name === 'image') {
        setImageSrc(URL.createObjectURL(e.target.files[0]));
        setFormData((prevData) => ({
            ...prevData,
            [name]: e.target.files[0],
        }));

       
        const form_data = new FormData();
        form_data.append('image', e.target.files[0]);

        try {
            const response = await getAxiosInstance().post(
                '/admin/upload_file',
                form_data,
            );
            const uploaded_data = response?.data?.data;
            setImageUplodData(uploaded_data);
        } catch (error) {
            console.error('Error uploading image:', error);
        }
    } else {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }
};

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (CheckChanges === false) return toast.error('No changes are done');
      const response = await getAxiosInstance().post(
        `/admin/updateProfile/${Admin_data?.id}`,
        formData,
      );
      if (response) {
        window.location.reload(true)
        toast.success('Admin updated Successfully!');
        setCheckChanges(false);
      } else {
        toast.error('Invalid credentials. Please try again.');
      }
    } catch (error) {
      console.log(error);
      toast.error('An error occurred during login. Please try again later.');
    }
  }

  const uploadImage = async (e) => {
    e.preventDefault();

    try {
      if (imageUplodData == null) {
        toast.error('Please select a image');
      } else {
        const response = await getAxiosInstance().post(
          `admin/updateProfile/${Admin_data?.id}`,
          { image: imageUplodData },
        );
        if (response) {
          window.location.reload(true)
          toast.success('Profile picture updated successfully!');
          dispatch(Admin_get());
        } else {
          toast.error('Invalid credentials. Please try again.');
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(
        'An error occurred during image upload. Please try again later.',
      );
    }
  };

  return (
    <>
      <DefaultLayout>
        <div className="mx-auto max-w-270">
          <Breadcrumb pageName="Settings" />

          <div className="grid grid-cols-5 gap-8">
            <div className="col-span-5 xl:col-span-3">
              <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                <div className="border-b border-stroke py-4 px-7 dark:border-strokedark">
                  <h3 className="font-medium text-black dark:text-white">
                    Personal Information
                  </h3>
                  {/* <h3 className="font-medium text-green-500 dark:text-white ">
                    Location : {adminData?.location}{' '}
                  </h3> */}
                </div>
                <div className="p-7">
                  <form>
                    <div className="mb-5.5 flex flex-col gap-5.5 sm:flex-row">
                      <div className="w-full sm:w-full">
                        <label
                          className="mb-3 block text-sm font-medium text-black dark:text-white"
                          htmlFor="fullName"
                        >
                          Name
                        </label>
                        <div className="relative">
                          <input
                            className="w-full rounded border border-stroke bg-gray py-3 pl-[5px] pr-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                            type="text"
                            name="first_name"
                            value={formData.first_name}
                            onChange={handleChange}
                            id="first_name"
                            placeholder={
                              adminData?.first_name
                                ? adminData?.first_name
                                : 'admin name...'
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mb-5.5">
                      <label
                        className="mb-3 block text-sm font-medium text-black dark:text-white"
                        htmlFor="emailAddress"
                      >
                        Phone Number
                      </label>
                      <div className="relative">
                        <input
                          className="w-full rounded border border-stroke bg-gray py-3 pl-[5px] pr-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                          type="text"
                          name="phone_number"
                          value={formData?.phone_number?.substring(0, 14)}
                          onChange={handleChange}
                          id="phone_number"
                        />
                        {validate && <span className='text-red-700'>{validate}</span>}
                      </div>
                    </div>
                    <div className="mb-5.5">
                      <label
                        className="mb-3 block text-sm font-medium text-black dark:text-white"
                        htmlFor="emailAddress"
                      >
                        Email Address
                      </label>
                      <div className="relative">
                        <input
                          className="w-full rounded border border-stroke bg-gray py-3 pl-[5px] pr-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          id="email"
                          mailto:placeholder="devidjond45@gmail.com"
                          readOnly
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-4.5">
                      {/* <button
                        className="flex justify-center rounded border border-stroke py-2 px-6 font-medium text-black hover:shadow-1 dark:border-strokedark dark:text-white"
                        type="button"
                      >
                        Cancel
                      </button> */}
                      <button
                        onClick={handleSubmit}
                        className="flex justify-center rounded bg-primary py-2 px-6 font-medium text-gray hover:bg-opacity-90"
                        type="submit"
                      >
                        Update
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            <div className="col-span-5 xl:col-span-2">
              <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                <div className="border-b border-stroke py-4 px-7 dark:border-strokedark">
                  <h3 className="font-medium text-black dark:text-white">
                    Your Photo
                  </h3>
                </div>
                <div className="p-7">
                  <form action="#">
                    <div className="mb-4 flex items-center gap-2">
                      <div className="profile_image">
                        <CircleImage imageUrl={Admin_data?.image} />
                      </div>
                      <div>
                        <p className="font-bold text-black">
                          User :
                          <span className="font-bold text-black">
                            {' '}
                            {adminData?.first_name}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div
                      id="FileUpload"
                      className="relative mb-5.5 block w-full cursor-pointer appearance-none rounded border border-dashed border-primary bg-gray py-4 px-4 dark:bg-meta-4 sm:py-7.5"
                    >
                      <input
                        type="file"
                        onChange={handleChange}
                        name="image"
                        accept="image/*"
                        className="absolute inset-0 z-50 m-0 h-full w-full cursor-pointer p-0 opacity-0 outline-none"
                      />
                      <div className="flex flex-col items-center justify-center space-y-3">
                        {imageSrc ? (
                          <img
                            src={imageSrc}
                            alt="Uploaded"
                            className="max-w-full max-h-80"
                          />
                        ) : (
                          <>
                            <Upload_Svg />
                            <p>
                              <span className="text-primary">
                                Click to upload
                              </span>{' '}
                              or drag and drop
                            </p>
                            <p className="mt-1.5"> PNG, JPG</p>
                            <span>Update your profile pic</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-end gap-4.5">
                      <button
                        onClick={() => setImageSrc('')}
                        className="flex justify-center rounded border border-stroke py-2 px-6 font-medium text-black hover:shadow-1 dark:border-strokedark dark:text-white"
                        type="button"
                      >
                        Cancel
                      </button>
                      <button
                        className="flex justify-center rounded bg-primary py-2 px-6 font-medium text-gray hover:bg-opacity-90"
                        type="button"
                        onClick={uploadImage}
                      >
                        Update
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DefaultLayout>
    </>
  );
};
export default Settings;
