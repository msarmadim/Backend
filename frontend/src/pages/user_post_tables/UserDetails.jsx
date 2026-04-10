import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types';
import SwipeableViews from 'react-swipeable-views';
import { useTheme } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import DefaultLayout from '../../layout/DefaultLayout';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';
import UserOne from '../../images/user_icon.png';
import getAxiosInstance from '../../utils/axios.config';
import { BaseUrl, BaseUrl_API } from '../../utils/baseUrl';
import MUIDataTable from 'mui-datatables';
import Fab from '@mui/material/Fab';
import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';


function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    'aria-controls': `full-width-tabpanel-${index}`,
  };
}

export default function UserDetail() {
  const router = useNavigate();
  const theme = useTheme();
  const [value, setValue] = useState(0);
  const [is_view, setIs_view] = useState(false);
  const [userDetails, setUserDetails] = useState({
    user: {},
    company: {},
    workers: [],
    project: []
  });


  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleChangeIndex = (index) => {
    setValue(index);
  };

  const { id } = useParams()

  const fetchuserDetails = async () => {
    try {
      const response = await getAxiosInstance().get(`/admin/getUserDetail/${id}`);
      const data = response?.data?.data;
      setUserDetails({ user: data?.user, company: data?.company,workers:data?.workers, project: data?.project });
    } catch (error) {
      console.error('Error fetching user data: ', error);
    }
  };

  useEffect(() => {
    fetchuserDetails();
  }, []);



  const formFields = [
    {
      label: 'Name',
      id: 'name',
      value: userDetails?.user.first_name || '',

    },
    {
      label: 'E-mail',
      id: 'email',
      value: userDetails?.user.email || '',
    },
    {
      label: 'Phone Number',
      id: 'phonenumber',
      value: userDetails?.user.phone_number || '',
    },
    {
      label: 'Company Name',
      id: 'company_name',
      value: userDetails?.user.company_name || '',
    },
    {
      label: 'Location',
      id: 'location',
      value: userDetails?.location || "India",
    },
    {
      label: 'Status',
      id: 'status',
      value: userDetails?.status || 'Active',
    },
  ];


  const companyFormFields = [
    {
      label: 'Company Name',
      id: 'name',
      value: userDetails?.company.company_name || '',

    },
    {
      label: 'Company Size',
      id: 'email',
      value: userDetails?.company.company_size || '',
    },
    {
      label: 'Industry Type',
      id: 'Industry Type',
      value: userDetails?.company.industry_type || '',
    },
    {
      label: 'Role',
      id: 'role',
      value: userDetails?.company.role || 'Engineer',
    },
  ];

  const workerColumns = [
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
      name: 'phone_number',
      label: 'phone',
      options: {
        filter: true,
        sort: false,
      },
    },

    {
      name: 'job_title',
      label: 'Job Title',
      options: {
        filter: true,
        sort: false,
      },
    },

    {
      name: 'action',
      label: 'Action',
      options: {
        filter: true,
        sort: false,
        customBodyRender: (value, tableMeta) => {
          return (
            <div>
              <Fab
                size="small"
                color="success"
                aria-label="add"
                sx={{ marginRight: '4px' }}
                onClick={() => {
                  router(`/workerView/${userDetails.workers[tableMeta.rowData[0] - 1]['id']}`)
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

  const workermodifiedData = userDetails.workers?.map((item, index) => ({
    ...item,
    serialNumber: index + 1
  }));

  const projectColumns = [
    {
      name: 'serialNumber',
      label: 'S.No.',
      options: {
        filter: false,
        sort: true,
      },
    },
    {
      name: 'project_name',
      label: 'Project Name',
      options: {
        filter: true,
        sort: false,
      },
    },
    {
      name: 'project_number',
      label: 'Project Number',
      options: {
        filter: true,
        sort: false,
      },
    },
    {
      name: 'project_address',
      label: 'Project address',
      options: {
        filter: true,
        sort: false,
      },
    },

    {
      name: 'start_date',
      label: 'Start Date',
      options: {
        filter: true,
        sort: false,
      },
    },

    {
      name: 'end_date',
      label: 'End Date',
      options: {
        filter: true,
        sort: false,
      },
    },

    {
      name: 'action',
      label: 'Action',
      options: {
        filter: true,
        sort: false,
        customBodyRender: (value, tableMeta) => {
          return (
            <div>
              <Fab
                size="small"
                color="success"
                aria-label="add"
                sx={{ marginRight: '4px' }}
                onClick={() => {
                  router(`/projectView/${userDetails.project[tableMeta.rowData[0] - 1]['id']}`)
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
    print: false,
    sort: true,
    selectableRows: false,
    filter: false,
    search: true,
    viewColumns: false,
    responsive: "scroll",
  };

  const modifiedData = userDetails.project?.map((item, index) => ({
    ...item,
    serialNumber: index + 1
  }));

  return (
    <DefaultLayout>
      <Breadcrumb pageName={'User Details'} showBackLink={true}/>
      <Box sx={{ bgcolor: 'background.paper', width: '100%' }}>
        <AppBar position="static" color='success'>
          <Tabs
            value={value}
            onChange={handleChange}
            indicatorColor="primary"
            textColor="inherit"
            variant="fullWidth"
            aria-label="full width tabs example"
          >
            <Tab label="User Details" {...a11yProps(0)} />
            <Tab label="Company Details" {...a11yProps(1)} />
            <Tab label="Projects" {...a11yProps(2)} />
          </Tabs>
        </AppBar>
        <SwipeableViews
          axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
          index={value}
          onChangeIndex={handleChangeIndex}
        >
          <TabPanel value={value} index={0} dir={theme.direction}>
            <div className="addpost bg-white p-3 rounded-[5px] shadow-[0_4px_8px_0_rgba(0,0,0,0.2),0_6px_20px_0_rgba(0,0,0,0.19)]">
              <div className="flex md:flex-row flex-col mt-3">
                <div>
                  {
                    <img
                      src={userDetails.user.image ? `${BaseUrl_API}/images/${userDetails.user.image}` : UserOne}
                      alt=""
                      className="w-full max-w-[200px]  min-w-[200px] h-[200px]  rounded-[100%]"
                    />
                  }
                </div>
                <div className="md:w-2/3 md:ml-15">
                  {formFields.map((field, index) => (
                    <div className="mb-4 flex sm:items-center items-start justify-between flex-col sm:flex-row" key={index}>
                      <label className="block text-gray-700 w-full max-w-[150px]  font-bold mb-2 text-black">
                        {field.label}
                      </label>
                      <p className="text-gray-700 max-w-[100%] w-full  text-black border-[#ddd] w-[80%] border rounded-[5px] p-[5px]">
                        {field.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabPanel>
          <TabPanel value={value} index={1} dir={theme.direction}>
            <div className="addpost bg-white p-3 rounded-[5px] shadow-[0_4px_8px_0_rgba(0,0,0,0.2),0_6px_20px_0_rgba(0,0,0,0.19)]">
              <div className="flex :mdflex-row ">
                <div>
                  {
                    <img
                      src={userDetails.company.logo ? `${BaseUrl_API}/images/${userDetails.company.logo}` : UserOne}
                      alt=""
                      className="w-full max-w-[200px] min-w-[200px] h-[200px]   rounded-[100%]"
                    />
                  }
                </div>
                <div className="md:w-2/3 md:l-15 md:mt-0 mt-4 ml-7">
                  {companyFormFields.map((field, index) => (
                    <div className="mb-4 flex sm:items-center items-start justify-between flex-col sm:flex-row" key={index}>
                      <label className="block text-gray-700 w-full max-w-[150px]  font-bold mb-2 text-black">
                        {field.label}
                      </label>
                      <p className="text-gray-700 max-w-[100%] w-full  text-black border-[#ddd] w-[80%] border rounded-[5px] p-[5px]">
                        {field.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <section className="section mt-5">
              <MUIDataTable
                title={'Company Workers'}
                data={workermodifiedData}
                columns={workerColumns}
                options={options}
              />
            </section>
          </TabPanel>
          <TabPanel value={value} index={2} dir={theme.direction}>
            <section className="section">
              <MUIDataTable
                title={'Projects List'}
                data={modifiedData}
                columns={projectColumns}
                options={options}
              />
            </section>
          </TabPanel>
        </SwipeableViews>
      </Box>
    </DefaultLayout>

  );
}