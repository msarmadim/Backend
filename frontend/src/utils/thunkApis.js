import { createAsyncThunk } from '@reduxjs/toolkit';
import getAxiosInstance from './axios.config';
import { toast } from 'react-toastify';

export const fetchData = createAsyncThunk('fetch/get_cms_data', async () => {
  try {
    const response = await getAxiosInstance().get(`/admin/getCms`);
    console.log(response.data, 'response');
    return response?.data.body;
  } catch (error) {
    console.log(error);
  }
});

export const get_all_users = createAsyncThunk(
  'fetch/get_all_users',
  async () => {
    try {
      const response = await getAxiosInstance().get('/admin/getAllUsers');
      console.log(response.data?.data, 'users');
      return response.data?.data;
    } catch (error) {
      console.log(error);
    }
  },
);

export const get_categories = createAsyncThunk(
  'fetch/get_categories',
  async () => {
    try {
      const response = await getAxiosInstance().get('/admin/getCategories');
      console.log(response.data?.data, 'category');
      return response.data?.data;
    } catch (error) {
      console.log(error);
    }
  },
);



export const get_help = createAsyncThunk('fetch/help', async () => {
  try {
    const response = await getAxiosInstance().get('/get_help');
    console.log(response, 'response');
    return response?.data?.help;
  } catch (error) {
    console.log(error);
  }
});

export const get_report_notification = createAsyncThunk(
  'fetch/report_notification',
  async () => {
    try {
      const response = await getAxiosInstance().get('/get_report_notification');
      console.log(response?.data?.data, 'noo');
      return response?.data?.data;
    } catch (error) {
      console.log(error);
    }
  },
);

export const get_support = createAsyncThunk('fetch/support', async () => {
  try {
    const response = await getAxiosInstance().get('/admin/supportListing');
     console.log(response, 'response');
    return response?.data?.data;
  } catch (error) {
    console.log(error);
  }
});

export const Get_all_post = createAsyncThunk('fetch/post_data', async () => {
  try {
    const response = await getAxiosInstance().get(`/all_user_post`);
    console.log(response, 'hjgjgjgg');
    return response?.data?.user_post;
  } catch (error) {
    if (error.response.status === 403) {
      toast.error(error.response.data.message);
      localStorage.clear();
    }
    console.log(error.response);
  }
});

export const Admin_get = createAsyncThunk('fetch/adminget', async () => {
  try {
    const response = await getAxiosInstance().get('/admin/getProfile');
    console.log(response.data,"DDD");
    const data = response.data.data;
    return data;
  } catch (error) {
    console.log(error);
    if (error?.response?.status === 403) {
      localStorage.clear();
    }
   
  }
});

export const Get_user_post = createAsyncThunk(
  'fetch/get_user_post',
  async (id) => {
    try {
      const response = await getAxiosInstance().get(`/get_user_post/${id}`);
      console.log(response, 'Get_user_post');
      return response?.data?.user_post;
    } catch (error) {
      console.log(error);
    }
  },
);


export const Get_user_of_month = createAsyncThunk('fetch/get_user_of_month', async (value) => {
 
  try {
    const response = await getAxiosInstance().get(`/admin/dashboardChart?year=${value}`);
   console.log(response?.data,"userChart")
   return response?.data
  } catch (error) {
    console.log(error);
    if (error?.response?.status === 403) {
      localStorage.clear();
    }
   
  }
});

