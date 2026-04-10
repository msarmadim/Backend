
import React from 'react';


const ToastComponent = ({message,isOpen}) => {

  return (
    <>
      {isOpen?<>
        {
          message && <div className="fixed right-4 top-4 z-50 rounded-md bg-green-500 px-4 py-2 text-white transition hover:bg-green-600">
          <div className="flex items-center space-x-2">
            <span className="text-3xl"><i className="bx bx-check"></i></span>
            <p className="font-bold">{message}</p>

          </div>
          {/* <button id="toastBtn" type="button" onClick={openToast} className="rounded-md bg-blue-500 px-4 py-2 font-bold text-white transition hover:bg-blue-600">Launch toast</button> */}

        </div>
        }
      
      </>:""}
    </>
  );
};




export default ToastComponent;
