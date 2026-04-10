import React, { useState } from 'react';
import getAxiosInstance from '../../../utils/axios.config';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export const Help_Form = ({setHelpForm}) => {

  const [formData, setFormData] = useState({
    question: '',
    answer: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await getAxiosInstance().post('/create_help', formData);
    
    
      if(response.status===201){
        setHelpForm(false)
        toast.success(response?.data.message)
      }
      
    } catch (error) {
      toast.error(error.message)
      console.error('Error:', error);
    }
  };

  return (
    <div className='h-screen '>
     
      <div className='w-full'>
        <form onSubmit={handleSubmit} className='bg-white shadow-md rounded px-8 pt-6 pb-8'>
          <div className='mb-4'>
            <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor="question">Question</label>
            <input 
              type="text" 
              id="question" 
              name="question"
              placeholder='Add Question..' 
              className='input_field rounded w-full' 
              value={formData.question} 
              onChange={handleChange} 
            />
          </div>
          <div className='mb-6'>
            <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor="answer">Answer</label>
            <input 
              type="text" 
              id="answer" 
              name="answer"
              placeholder='Add Answer..' 
              className='input_field rounded w-full' 
              value={formData.answer} 
              onChange={handleChange} 
            />
          </div>
          <div className='mb-4'>
            <button type="submit" className='bg-black hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>
              Add Help
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
