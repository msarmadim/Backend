import React, { useEffect, useMemo, useState } from 'react';
import DefaultLayout from '../../layout/DefaultLayout';
import { useParams } from 'react-router-dom';
import { BaseUrl_API } from '../../utils/baseUrl';
import getAxiosInstance from '../../utils/axios.config';
import { IoChatbubbleOutline } from 'react-icons/io5';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
const Report_view = () => {
  const [report, setReport] = useState();
  const { id } = useParams();
  const reportData=useMemo(()=>report,[report])
  console.log(reportData,"ooo")
  const [viewComments,setViewComments]=useState(false)
  const report_fetch = async () => {
    try {
      const response = await getAxiosInstance().get(`/get_user_report/${id}`);

      if (response?.status === 200) {
        setReport(response?.data?.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  
  useEffect(() => {
    report_fetch();
  }, []);
  return (
    <DefaultLayout>
     {reportData && <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className=" ">
          <div className="card bg-white !shadow-lg p-10 rounded-[10px]">
            <h3 className="font-semibold text-primary text-[20px] mb-4 underline capitalize">
              Reporting User
            </h3>
            <div className="text-center">
              {report && (
                <img
                  src={`${BaseUrl_API}${ reportData && reportData[0]?.reporting_user[0]?.Profile_pic}`}
                  alt=""
                  className="w-full max-w-[200px] aspect-square mx-auto rounded-[100%]"
                />
              )}
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 mb-2">
              <li className="">
                <h4 className="text-[#333] text-[16px] font-medium">
                  Report user:
                </h4>
              </li>
              <li className="">
                <h5 className="text-[#333] text-[14px] font-medium capitalize sm:text-right">
                { reportData && reportData[0]?.reporting_user[0].FirstName}
                </h5>
              </li>
            </ul>
            <ul className="grid grid-cols-1 sm:grid-cols-2 mb-2">
              <li className="">
                <h4 className="text-[#333] text-[16px] font-medium">
                  Location:
                </h4>
              </li>
              <li className="">
                <h5 className="text-[#333] text-[14px] font-medium capitalize sm:text-right">
                { reportData && reportData[0]?.reporting_user[0].location}
                </h5>
              </li>
            </ul>
            <ul className="grid grid-cols-1 sm:grid-cols-2 mb-2">
              <li className="">
                <h4 className="text-[#333] text-[16px] font-medium">
                  Phone Number:
                </h4>
              </li>
              <li className="">
                <h5 className="text-[#333] text-[14px] font-medium capitalize sm:text-right">
                { reportData && reportData[0]?.reporting_user[0].Phonenumber}
                </h5>
              </li>
            </ul>
            <ul className="grid grid-cols-1 sm:grid-cols-2 mb-2">
              <li className="">
                <h4 className="text-[#333] text-[16px] font-medium">Reason:</h4>
              </li>
              <li className="">
                <h5 className="text-[#333] text-[14px] font-medium capitalize text-justify">
                { reportData && reportData[0]?.reason}
                </h5>
              </li>
            </ul>
          </div>
        </div>
        
      
        

<div className="w-full max-w-[600px] mx-auto">
<h3 className="font-semibold text-primary text-[20px] mb-4 underline capitalize">
              Reported Post
            </h3>
        <div className="bg-white !shadow-lg rounded-[20px] p-4 mx-auto">
          <img
              src={`${BaseUrl_API}${ reportData && reportData[0]?.reported_post[0]?.post_image}`}
            className="rounded max-h-[400px] w-auto mx-auto"
          />
          <div className="flex justify-start items-center gap-4 border-b border-[rgb(221,221,221)] py-2">
            <div className="flex justify-start items-center">
              <FaHeart className="text-[#651f71] text-[16px]" />
              &nbsp;
              <span className="text-[#888] text-[16px] font-semibold">
                ({`${ reportData && reportData[0]?.reported_post[0]?.likecount}`})
              </span>
            </div>
          
            <div className="flex justify-start items-center ml-auto">
              <IoChatbubbleOutline className="text-[#333] text-[16px]" />
              &nbsp;
              <span className="text-[#888] text-[16px] font-semibold">
                ({`${ reportData && reportData[0]?.reported_post[0]?.commentscount}`})
              </span>
            </div>
          </div>

          <h5 className="my-3 text-[#333] font-semibold">
            {/* User : {post && post[0]?.user?.FirstName} */}
          </h5>
          {/* <p className="text-[#888]">{post && post[0]?.title}</p> */}
          <a
            onClick={() => setViewComments(!viewComments)}
            className="cursor-pointer underline"
          >
            {' '}
            View All comments
          </a>

          {/* {viewComments &&
            reportData && reportData[0]?.reported_post[0]?.comments?.map((item) => {
              return (
                <div className="comment_received" key={item._id}>
                  <div className="post_circle_sm_img">
                    <img src={userImg} className="" alt="" />
                  </div>
                  <div>
                    <div className="text-start bg-light p-3 rounded-3">
                      <h6>Jacson</h6>
                      <span>1 days ago</span>
                      <p className="w-[500px]">{item.comment}</p>
                    </div>
                    <div className="w-[100%] float-right">
                      <div className="com_rec_footer">
                        
                        <div className="my-auto"></div>
                        <button
                          type="submit"
                          onClick={() => reply(item._id)}
                          className="reply_btn"
                        >
                          Reply
                        </button>
                        <div className="ml-5 w-[100%]">
                          {item?.reply?.map((ele) => {
                          
                            return (
                              <div className="reply_content">
                                <div className="text-start bg-light p-3 rounded-3">
                                  <h6>Jacson</h6>
                                  <span>1 days ago</span>
                                  <p className="w-[500px]">yututyutut</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })} */}

        
        </div>
      </div>
        
      </div>
}
    
    </DefaultLayout>
  );
};

export default Report_view;
