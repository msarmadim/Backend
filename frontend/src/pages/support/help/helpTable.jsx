import React, { useState } from 'react';
import DefaultLayout from '../../../layout/DefaultLayout';

export const Help_Table = ({ help_data }) => {
  console.log(help_data, 'klklk');
  const [questions, setQuestions] = useState([
    {
      id: 1,
      question: 'How to do something?',
      answer: 'You can do something by following these steps...',
    },
    {
      id: 2,
      question: 'What is something else?',
      answer: 'Something else is...',
    },
    // Add more questions and answers as needed
  ]);

  return (
    <>
      {help_data?.map((question) => (
        <div key={question.id} className='mb-4 border-b border-[#ddd] pb-4'>
          <label
            htmlFor=""
            className="text-[14px] font-medium text-[#333] mb-1 block"
          >
            Q : {question.question}
          </label>
          <p className="text-[#000] text-[13px] w-full p-2 rounded-[10px] !shadow-[0_0_5px_#c7c7c7] border-[#888] focus:outline-none"
          >Ans : {question.answer}</p>
        </div>
      ))}
      {/* <div className=" ">
        
        <div className="w-full bg-white">
          <div className="overflow-x-auto">
            <table className="table-auto w-full">
              <thead>
                <tr>
                  <th className="px-4 py-2">Question</th>
                  <th className="px-4 py-2">Answer</th>
                </tr>
              </thead>
              <tbody>
                {help_data?.map((question) => (
                  <tr key={question.id}>
                    <td className="border px-4 py-2">{question.question}</td>
                    <td className="border px-4 py-2">{question.answer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div> */}
    </>
  );
};
