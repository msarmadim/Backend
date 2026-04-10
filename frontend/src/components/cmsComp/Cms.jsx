import React, { useEffect, useState } from "react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { fetchData } from "../../utils/thunkApis";
import getAxiosInstance from "../../utils/axios.config";

function CmsComp({ abouts, setAbouts, pageTitle }) {
  const dispatch = useDispatch();
  const [errors, setErrors] = useState({ title: "", content: "" });

  const Aboutsupdatehandle = async (e) => {
    e.preventDefault();
    let id = typeof abouts?.id !== undefined && abouts?.id;
    if (!abouts.title.trim()) {
      setErrors((prevErrors) => ({ ...prevErrors, title: "Title is required" }));
      return;
    }
    if (!abouts.content.trim()) {
      setErrors((prevErrors) => ({ ...prevErrors, content: "Content is required" }));
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", abouts?.title);
      formData.append("content", abouts?.content);
      const response = await getAxiosInstance().put(`/admin/updateCms/${id}`, formData);
      if (response.data) {
        dispatch(fetchData());
        toast.success(`${abouts?.title} updated Successfully`);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleCKEditorChange = (event, editor) => {
    const content = editor.getData();
    setAbouts((prevState) => ({ ...prevState, content: content }));
    setErrors((prevErrors) => ({ ...prevErrors, content: "" }));
  };

  useEffect(() => {
    dispatch(fetchData());
  }, []);

  return (
    <div className="container mx-auto p-0">
      <div className="bg-white rounded-lg shadow">
        <div className="p-8">
          {/* <div className="flex items-start mb-6">
            <div className="mr-4">
              <h6 className="font-semibold">Chad Alexander</h6>
              <p className="text-gray-500">May 24, 2020</p>
            </div>
          </div> */}
          <form onSubmit={Aboutsupdatehandle} className="space-y-6">
            <div className="Editor">
              <div>
                <label htmlFor="blog-edit-title" className="block font-semibold text-black mb-3 mt-4">Title</label>
                <input
                  readOnly
                  type="text"
                  name="title"
                  value={abouts?.title}
                  id="blog-edit-title"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-[#651f71]"
                />
                {errors.title && <div className="text-red-500 mt-1">{errors.title}</div>}
              </div>
              <div>
                <label htmlFor="blog-editor" className="block  text-black mb-3 mt-4 font-semibold">Content</label>
                <div id="blog-editor" className="border rounded-md">
                  <CKEditor
                    editor={ClassicEditor}
                    name="content"
                    data={abouts?.content}
                    onChange={handleCKEditorChange}
                  />
                </div>
                {errors.content && <div className="text-red-500 mt-1">{errors.content}</div>}
              </div>
            </div>
            <div>
              <button type="submit" className="btn-primary  px-4 py-2 rounded-md">Save Changes</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CmsComp;
