import React, { useEffect, useState } from 'react';
import DefaultLayout from '../../layout/DefaultLayout';
import { FaHeart } from 'react-icons/fa';
import { FaRegHeart } from 'react-icons/fa6';
import { IoChatbubbleOutline } from 'react-icons/io5';
import { useParams } from 'react-router-dom';
import getAxiosInstance from '../../utils/axios.config';
import { BaseUrl_API } from '../../utils/baseUrl';
import './style.css';
import userImg from '../../images/user.png';
import { IoMdSend } from 'react-icons/io';
import { toast } from 'react-toastify';
import TimeAgo from '../timestamp/countDays';

const Show_post = ({ value }) => {
  let extname = '';

  if (value) {
    const parts = value?.split('.');
    const extension = parts[parts?.length - 1];
    extname = extension;
  }
  console.log(extname, 'extoooo');
  if (
    extname === 'mp4' ||
    extname === 'mov' ||
    extname === 'avi' ||
    extname === 'wmv'
  ) {
    return (
      <video
        width="320"
        height="240"
        controls
        className="rounded max-h-[400px] w-auto mx-auto"
      >
        <source src={`${BaseUrl_API}${value}`} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    );
  } else if (
    extname === 'jpg' ||
    extname === 'jpeg' ||
    extname === 'png' ||
    extname === 'gif'
  ) {
    return (
      <img
        src={`${BaseUrl_API}${value}`}
        className="rounded max-h-[400px] w-auto mx-auto"
      />
    );
  } else {
    return <span>{value}</span>;
  }
};

export const ViewPostDetails = () => {
  const userProfile = JSON.parse(localStorage.getItem('adminProfile'))?.data
    ?.Profile_pic;
  const userId = JSON.parse(localStorage.getItem('adminProfile'))?.data?._id;
  const [profilePic, setProfilePic] = useState(userProfile);
  const [commentValue, setCommentValue] = useState('');
  const [replyToggle, setReplyToggle] = useState(false);
  const [commentId, setCommentId] = useState();
  const [viewComments, setViewComments] = useState(false);
  // const userId = JSON.parse(localStorage.getItem('adminProfile'))?.data?._id;
  const { id } = useParams();
  const [post, setPost] = useState();
  const fetch_post_with_id = async () => {
    try {
      const response = await getAxiosInstance().get(
        `/get_post_id/${id}?user_Id=${userId}`,
      );
      console.log(response, 'pankljj');
      let data = response?.data?.user_post;
      setPost(data);
    } catch (error) {
      console.log(error);
    }
  };

  const reply = async (id) => {
    setReplyToggle(true);
    setCommentId(id);
  };

  const addComment = async () => {
    console.log('comment =====>');
    const userId = JSON.parse(localStorage.getItem('adminProfile'))?.data?._id;
    const commentData = {
      commentedUserId: userId,
      postId: id,
      comment: commentValue,
    };
    try {
      if (replyToggle) {
        const replyData = {
          replayUserId: userId,
          postId: id,
          userReply: commentValue,
          commentId: commentId,
        };
        const response = await getAxiosInstance().post(
          `/replycomment`,
          replyData,
        );
        console.log(response, 'hjkjhkhkh');
        setCommentValue('');
        if (response?.status === 200) {
          let message = response?.data?.message;
          toast.success(message);
          fetch_post_with_id();
        }
      } else {
        const response = await getAxiosInstance().post(`/comment`, commentData);

        console.log(response, 'hjkjhkhkh');
        if (response?.status === 200) {
          let message = response?.data?.message;

          toast.success(message);

          fetch_post_with_id();
        }
      }
      setCommentValue((state) => {
        state = '';
        return state;
      });
      console.log('comment =====> 2');
    } catch (error) {
      toast.error(error.message);
    }
  };
  console.log(post, 'klklklkl');

  useEffect(() => {
    fetch_post_with_id();
  }, []);

  const AddLike = async () => {
    const userId = JSON.parse(localStorage.getItem('adminProfile'))?.data?._id;
    try {
      const liked_details = {
        LikedUserId: userId,
        postId: id,
      };
      const response = await getAxiosInstance().post(
        '/likepost',
        liked_details,
      );
    
    } catch (error) {
      console.log(error);
    }
  };

  console.log(post && post, 'post[0]?.post_image');
  // console.log(`${BaseUrl_API}${post && post[0]?.post_image}`, 'bhnkjhkhkhk');
  return (
    <DefaultLayout>
      <div className="w-full max-w-[600px] mx-auto">
        <div className="bg-white !shadow-lg rounded-[20px] p-4 mx-auto">
          <Show_post value={post && post[0]?.post_image} />

          <div className="flex justify-start items-center gap-4 border-b border-[rgb(221,221,221)] py-2">
            <div className="flex justify-start items-center">
              <FaHeart
                onClick={() => AddLike()}
                className="text-[#651f71] text-[16px]"
              />
              &nbsp;
              <span className="text-[#888] text-[16px] font-semibold">
                ({`${post && post[0]?.likesCount}`})
              </span>
            </div>
            <div className="flex justify-start items-center">
              <FaRegHeart className="text-[#333] text-[16px]" />
              &nbsp;
              <span className="text-[#888] text-[16px] font-semibold">
                ({`${post && post[0]?.dislikesCount}`})
              </span>
            </div>
            <div className="flex justify-start items-center ml-auto">
              <IoChatbubbleOutline className="text-[#333] text-[16px]" />
              &nbsp;
              <span className="text-[#888] text-[16px] font-semibold">
                ({`${post && post[0]?.commentCount}`})
              </span>
            </div>
          </div>

          <h5 className="my-3 text-[#333] font-semibold">
            User : {post && post[0]?.user?.FirstName}
          </h5>
          <p className="text-[#888]">{post && post[0]?.title}</p>
          <a
            onClick={() => setViewComments(!viewComments)}
            className="cursor-pointer underline"
          >
            {' '}
            View All comments
          </a>

          {viewComments &&
            post &&
            post[0]?.comments?.map((item) => {
              // console.log(item, 'comment istma ============');
              return (
                <div className="comment_received" key={item._id}>
                  <div className="post_circle_sm_img">
                    <img
                      src={
                        post &&
                        `${BaseUrl_API}${post[0]?.commentsUsers?.Profile_pic}`
                      }
                      className=""
                      alt=""
                    />
                  </div>
                  <div className='w-full'>
                    <div
                      className="text-start bg-[#f1f1f1] p-3 rounded-[10px]"
                      style={{ width: 'w-full', maxWidth: 'calc(100% - 130px)%' }}
                    >
                      <h6 className="text-black font-semibold">
                        {post[0]?.commentsUsers?.FirstName}
                      </h6>
                      <TimeAgo timestamp={item?.commentCreatedAt} />
                      <p className="">{item.comment}</p>
                    </div>
                    <div className="w-[100%] ml-auto" style={{maxWidth:'calc(100% - 130px)'}}>
                      <div className="com_rec_footer text-right">
                        {/* <div className="like_count ms-2">
                          <div className="members_list">
                            <img
                              src={userImg}
                              alt="user"
                              className="rounded-circle"
                            />
                            <img
                              src={userImg}
                              alt="user"
                              className="rounded-circle"
                            />
                            <img
                              src={userImg}
                              alt="user"
                              className="rounded-circle"
                            />
                          </div>
                          <span>25 Likes</span>
                        </div> */}
                        <div className="my-auto"></div>
                        <button
                          type="submit"
                          onClick={() => reply(item._id)}
                          className="reply_btn"
                        >
                          Reply
                        </button>
                      </div>
                    </div>
                    {item?.reply &&
                      item?.reply.map((ele) => {
                        return (
                          <>
                            <div className="comment_received" key={item._id}>
                              <div className="post_circle_sm_img">
                                <img
                                  src={
                                    post &&
                                    `${BaseUrl_API}${post[0]?.replyUsers?.Profile_pic}`
                                  }
                                  className=""
                                  alt=""
                                />
                              </div>
                              <div className='w-full'>
                                <div
                                  className="text-start bg-[#f1f1f1] p-3 rounded-[10px]"
                                  style={{
                                    width: 'w-full',
                                    maxWidth: 'calc(100% - 130px)',
                                  }}
                                >
                                  <h6 className="text-black font-semibold">
                                    {post[0]?.replyUsers?.FirstName}
                                  </h6>
                                  <TimeAgo timestamp={item?.commentCreatedAt} />
                                  <p className="w-fit">{ele?.userReply}</p>
                                </div>
                                <div className="w-[100%]" style={{maxWidth:'calc(100% - 130px)'}}>
                                  <div className="com_rec_footer">
                                    <div className="my-auto"></div>
                                    {/* <button
                                      type="submit"
                                      onClick={() => reply(item._id)}
                                      className="reply_btn"
                                    >
                                      Reply
                                    </button> */}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </>
                        );
                      })}
                  </div>
                </div>
              );
            })}
          <div class="comment_typearea">
            <div class="post_circle_sm_img">
              <img src={`${BaseUrl_API}${profilePic}`} class="" alt="" />
            </div>
            <textarea
              onChange={(e) => setCommentValue(e.target.value)}
              id=""
              placeholder="Write a comment…"
              value={commentValue}
            ></textarea>
            <div class="com_sub_btn">
              <label for="comImgUp2" class="d-flex">
                <i class="bx bx-image-alt"></i>
              </label>
              <div class="vr align-self-stretch"></div>
              <button onClick={addComment} type="submit">
                <IoMdSend />
              </button>
            </div>
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
};
