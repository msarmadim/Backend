import React, { useState, useEffect, useMemo } from 'react';
import MUIDataTable from 'mui-datatables';
import { Switch } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import DeleteIcon from '@mui/icons-material/Delete';

import Fab from '@mui/material/Fab';

import Avatar from '@mui/material/Avatar';
import getAxiosInstance from '../../utils/axios.config';
import ViewDetails from '../../components/detailsView/details_view';
import DefaultLayout from '../../layout/DefaultLayout';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';
import { BaseUrl_API, BaseUrl } from '../../utils/baseUrl';
import { get_all_users } from '../../utils/thunkApis';
import { useDispatch, useSelector } from 'react-redux';
import Swal from 'sweetalert2';
const blockType = [

  {
    id: 2,
    label: 'Block for week',
    value: 'week',
  },
  {
    id: 3,
    label: 'Block for month',
    value: 'month',
  },
  {
    id: 4,
    label: 'Delete Permanently',
    value: 'delete',
  },
];
const Usertable = () => {
  const [blockTypeValue, setBlockTypeVlaue] = useState();
  const router = useNavigate();
  const [data, setData] = useState([]);
  const [is_view, setIs_view] = useState(false);
  const [userId, setUserId] = useState();
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.all_users);
  const userData = useMemo(() => users, [users]);

  const handleStatusToggle = async (currentStatus, id) => {
    console.log(currentStatus, id, "Ss");
    const newStatus = currentStatus === 1 ? 0 : 1;
    try {
      await getAxiosInstance().put(`/admin/statusUpdate/${id}`, {
        status: newStatus,
      });
      dispatch(get_all_users());
      toast.success('Status Update Successfully');
    } catch (error) {
      console.error('Error:', error);
      toast.error(error);
    }
  };
  console.log(blockTypeValue, "blockTypeValue")
  const handleChange = async (e, id) => {
    const value = e.target.value;
    console.log(value, 'value');

    try {

      const result = await Swal.fire({
        title: 'User Block',
        text: 'Are you sure you want to Block User?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Yes, Block User',
      });

      if (result.isConfirmed) {
        setBlockTypeVlaue(value);
        const response = await getAxiosInstance().put(`/user/block/${id}`, { blockDuration: value })

        console.log(response, "block")
        if (response?.status === 200) {
          toast.success(response?.data?.data?.message);
          dispatch(get_all_users())
        }
        setBlockTypeVlaue('')
      }
    } catch (error) {
      console.log(error);
    }
  };

  const Viewuserdetails = (id) => {
    setUserId(id);
    // setIs_view(true);
    console.log(userId);
  };

  const columns = [
    {
      name: 'serialNumber',
      label: 'S.No.',
      options: {
        filter: false,
        sort: true,
      },
    },
    {
      name: 'first_name',
      label: 'Name',
      options: {
        filter: true,
        sort: false,
      },
    },
    {
      name: 'email',
      label: 'Email',
      options: {
        filter: true,
        sort: false,
      },
    },
    {
      name: 'company_name',
      label: 'Company Name',
      options: {
        filter: true,
        sort: false,
      },
    },
    {
      name: 'status',
      label: 'Status',
      options: {
        filter: true,
        sort: false,
        download:false,
        customBodyRender: (value, tableMeta) => (
          <Switch
            checked={value === 1}
            onChange={() => handleStatusToggle(value, userData[tableMeta.rowData[0] - 1]['id'])}
            inputProps={{ 'aria-label': 'controlled' }}
          />
        ),
      },
    },
    {
      name: 'image',
      label: 'Image',
      options: {
        filter: false,
        sort: false,
        customBodyRender: (value) => (
          <Avatar
            alt="Remy Sharp"
            src={`${BaseUrl_API}/images/${value}`}
            sx={{ width: 56, height: 56 }}
          />
        ),
      },
    },

    {
      name: 'action',
      label: 'Action',
      options: {
        filter: true,
        sort: false,
        download:false,
        customBodyRender: (value, tableMeta) => {
          return (
            <div>
              <Fab
                size="small"
                color="success"
                aria-label="add"
                sx={{ marginRight: '4px' }}
                onClick={() => {
                  router(`/userView/${userData[tableMeta.rowData[0] - 1]['id']}`)
                }
                }
              >
                <RemoveRedEyeOutlinedIcon />
              </Fab>

            </div>
          );
        },
      },
    },

  ];

  const options = {
    download: true,
    downloadOptions: {
      filename: 'users.csv', // Set your custom filename here
    },
    print: false,
    sort: true,
    selectableRows: false,
    filter: false,
    search: true,
    viewColumns: false,
    responsive: "scroll",

  };

  useEffect(() => {
    // fetchData()
    dispatch(get_all_users());
    // setData(userData);
  }, []);

  console.log(userData, "klklk")

  const modifiedData = userData?.map((item, index) => ({
    ...item,
    serialNumber: index + 1,
    isBlock: item?.Block_user?.Block,
    BlockTime: item?.Block_user?.type_of_block ? item?.Block_user?.type_of_block : "None"
  }));
  console.log(modifiedData, "modifiedDatalklkl")
  return (
    <DefaultLayout>
      <Breadcrumb pageName={is_view ? 'user details ' : 'User Listing '} />
      {is_view === false ? (
        <>
          <div className="app-content content ">
            <div className="content-overlay" />
            <div className="header-navbar-shadow" />
            <div className="content-wrapper container-xxl p-0">
              <div className="content-header row">
                <div className="content-header-left col-md-9 col-12 mb-2">
                  <div className="row breadcrumbs-top">
                    <div className="col-12">
                      {/* <h2 className="content-header-title float-start mb-0">
                        Users Listing
                      </h2> */}
                    </div>
                  </div>
                </div>
              </div>
              <section className="section">
                <MUIDataTable
                  title={''}
                  data={modifiedData}
                  columns={columns}
                  options={options}
                />
              </section>
            </div>
          </div>
        </>
      ) : (
        <ViewDetails setIs_view={setIs_view} userId={userId} />
      )}
    </DefaultLayout>
  );
};

export default React.memo(Usertable);
