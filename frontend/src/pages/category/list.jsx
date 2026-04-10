import React, { useState, useEffect, useMemo } from 'react';
import MUIDataTable from 'mui-datatables';
import { Switch } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { MdEdit } from "react-icons/md";
import Fab from '@mui/material/Fab';

import Avatar from '@mui/material/Avatar';
import getAxiosInstance from '../../utils/axios.config';
import ViewDetails from '../../components/detailsView/details_view';
import DefaultLayout from '../../layout/DefaultLayout';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';
import { BaseUrl_API, BaseUrl } from '../../utils/baseUrl';
import { fetchData, get_categories } from '../../utils/thunkApis';
import { useDispatch, useSelector } from 'react-redux';
import Swal from 'sweetalert2';
import FormModal from '../../components/Modal/FormModal';


const Categorytable = () => {
    const router = useNavigate();

    const [open, setOpen] = useState(false);
    const [data, setData] = useState({
        id: 0,
        name: ""
    });
    const handleOpen = (id, name) => {
        setData({ id, name });
        setOpen(true)
    };
    const handleClose = () => setOpen(false);

    const dispatch = useDispatch();
    const category = useSelector((state) => state.category.category_list);
    const categoryData = useMemo(() => category, [category]);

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
            name: 'name',
            label: 'Name',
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
                                onClick={() =>
                                    handleOpen(categoryData[tableMeta.rowData[0] - 1]['id'], categoryData[tableMeta.rowData[0] - 1]['name'])
                                }
                            >
                                <EditIcon />
                            </Fab>

                            <Fab
                                size="small"
                                color="danger"
                                aria-label="add"
                                sx={{ marginRight: '4px' }}
                                onClick={() =>
                                    categoryDelete(categoryData[tableMeta.rowData[0] - 1]['id'])
                                }
                            >
                                <DeleteIcon />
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


    useEffect(() => {
        dispatch(get_categories());
    }, [open]);


    async function categoryDelete(id) {
        try {

            const result = await Swal.fire({
                title: "Confirm Delete?",
                text: "Are you sure you want to delete ?",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#d33",
                cancelButtonColor: "#3085d6",
                confirmButtonText: "Delete",
            });

            if (result.isConfirmed) {

                const response = await getAxiosInstance().delete(`/admin/deleteCategory/${id}`);

                if (response?.data) {
                    setTimeout(() => {
                        dispatch(get_categories())
                        toast.error(response?.data.message);
                    }, 0);
                }

            }


        } catch (error) {
            console.log(error);
        }
    }


    const modifiedData = categoryData?.map((item, index) => ({
        ...item,
        serialNumber: index + 1,
        name: item?.name
    }));



    return (
        <DefaultLayout>
            <Breadcrumb pageName={' Industry Types Listing'} />
            <div className="app-content content ">
                <div className="content-overlay" />
                <div className="header-navbar-shadow" />
                <div className="content-wrapper container-xxl p-0">
                    <div className="content-header row">
                        <div className="content-header-left col-md-9 col-12 mb-2">
                            <div className="row breadcrumbs-top">
                                <div className="col-12 flex ">
                                    {/* <h2 className="content-header-title float-start mb-0">
                                        Industry Types Listing
                                    </h2> */}
                                    <button className='btn btn-primary bg-black text-white text-[14px] rounded-[10px] p-2'
                                        onClick={() => router("/create_category")}
                                        style={{
                                            width: "100%",maxWidth: "100px", marginLeft: "auto",
                                            marginBottom: "0px"
                                        }} >Add+</button>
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

            <FormModal state={open} data={data} close={handleClose} type={1} fetch={get_categories()} />

        </DefaultLayout>
    );
};

export default React.memo(Categorytable);
