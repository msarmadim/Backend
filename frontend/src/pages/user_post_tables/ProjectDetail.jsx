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
                <Box sx={{ p: 2 }}>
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

export default function ProjectDetail() {
    const router = useNavigate();
    const theme = useTheme();
    const [value, setValue] = useState(0);
    const [is_view, setIs_view] = useState(false);
    const [projectDetails, setprojectDetails] = useState({
        project: {},
        workers: []
    });


    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    const handleChangeIndex = (index) => {
        setValue(index);
    };


    const { id } = useParams()

    const fetchProjectDetails = async () => {
        try {
            const response = await getAxiosInstance().get(`/admin/projectDetail/${id}`);
            const data = response?.data?.data;
            console.log(data);
            setprojectDetails({ project: data?.project ,workers:data?.workers });
        } catch (error) {
            console.error('Error fetching user data: ', error);
        }
    };

    useEffect(() => {
        fetchProjectDetails();
    }, []);


    const formFields = [
        {
            label: 'Project Name',
            id: 'project_name',
            value: projectDetails?.project.project_name || '',
        },
        {
            label: 'Project Number',
            id: 'project_number',
            value: projectDetails?.project.project_number || '',
        },
        {
            label: 'Project Address',
            id: 'project_address',
            value: projectDetails?.project.project_address || '',
        },
        {
            label: 'Project City',
            id: 'project_city',
            value: projectDetails?.project.project_city || '',
        },
        {
            label: 'Project Province',
            id: 'project_city',
            value: projectDetails?.project.province || '',
        },
        {
            label: 'Project Country',
            id: 'project_country',
            value: projectDetails?.project.project_country || '',
        },
        {
            label: 'Start Date',
            id: 'start_date',
            value: projectDetails?.project.start_date || '',
        },
        {
            label: 'End Date',
            id: 'end_date',
            value: projectDetails?.project.start_date || '',
        }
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
                                    router(`/workerView/${projectDetails.workers[tableMeta.rowData[0] - 1]['id']}`)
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

    const modifiedData = projectDetails.workers?.map((item, index) => ({
        ...item,
        serialNumber: index + 1

    }));




    return (
        <DefaultLayout>
            <Breadcrumb pageName={'Project'} showBackLink={true} />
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
                        <Tab label="Project Details" {...a11yProps(0)} />
                        <Tab label="Workers" {...a11yProps(1)} />
                    </Tabs>
                </AppBar>
                <SwipeableViews
                    axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
                    index={value}
                    onChangeIndex={handleChangeIndex}
                >
                    <TabPanel value={value} index={0} dir={theme.direction}>
                        <div className="addpost bg-white p-3 rounded-[5px] shadow-[0_4px_8px_0_rgba(0,0,0,0.2),0_6px_20px_0_rgba(0,0,0,0.19)]">
                            <div className="flex md:flex-row flex-col">
                                <div>
                                    {
                                        <img
                                            src={projectDetails.project.image ? `${BaseUrl_API}/images/${projectDetails?.project?.image}` : UserOne}
                                            alt=""
                                            className="w-full max-w-[200px] min-w-[200px] h-[200px]  rounded-[100%]"
                                        />
                                    }
                                </div>
                                <div className="md:w-2/3 md:ml-15 md:mt-0 mt-4">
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
                        <section className="section">
                            <MUIDataTable
                                title={'Workers List'}
                                data={modifiedData}
                                columns={workerColumns}
                                options={options}
                            />
                        </section>

                    </TabPanel>
                </SwipeableViews>
            </Box>
        </DefaultLayout>

    );
}