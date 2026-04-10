import React, { useEffect, useMemo, useState } from 'react';
import DefaultLayout from '../../layout/DefaultLayout';
import { useParams } from 'react-router-dom';
import getAxiosInstance from '../../utils/axios.config';
import TimeAgo from '../../components/timestamp/countDays';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';


export const SupportView = () => {
  const [supportData, setSupportData] = useState({});
  const supportMemo = useMemo(() => supportData, [supportData]);
  const { id } = useParams();
  const get_support = async () => {
    try {
      const response = await getAxiosInstance().get(
        `/admin/supportView/${id}`,
      );


      setSupportData(response?.data?.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    get_support();
  }, []);

  const supportInfo = [
    { label: 'User', data: supportData?.name },
    { label: 'Email', data: supportData?.email },
    { label: 'Phone Number', data: supportData?.phone },
    { label: 'Days', data:<TimeAgo timestamp={supportData?.createdAt}/> },
    { label: 'Message', data:supportData?.message },
  ];
  return (
    <DefaultLayout>
       <Breadcrumb   pageName={"Support Details"} showBackLink={true}/>
      <div className="md:w-[80%] w-full mx-auto">
        <div className="card bg-white !shadow-lg px-8 py-2 rounded-[10px]">
          <h3 className="font-semibold text-primary text-[20px] text-center border-b py-2 mb-4  capitalize">
         Support
          </h3>

          <ul className="grid grid-cols-1 sm:grid-cols-2 mb-2 ">
            {supportInfo?.map((item) => {
              return (
                <>
                  <li className="py-2">
                    <h4 className="text-[#333] text-[16px] font-medium">
                      {item?.label}:
                    </h4>
                  </li>
                  <li className="py-2">
                    <h5 className="text-[#333] text-[14px] font-medium sm:text-left">
                      {item?.data}
                    </h5>
                  </li>
                </>
              );
            })}
          </ul>
  
        </div>
      </div>
    </DefaultLayout>
  );
};
