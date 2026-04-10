import React, { useEffect, useState } from 'react'
import DefaultLayout from '../../../layout/DefaultLayout';
import { Help_Form } from './help_form';
import Breadcrumb from '../../../components/Breadcrumbs/Breadcrumb';
import { Help_Table } from './helpTable';
import { useDispatch, useSelector } from 'react-redux';
import { get_help } from '../../../utils/thunkApis';

export const Help = () => {
  const [helpForm, setHelpForm] = useState(false);
  const dispatch = useDispatch();
  const help_data = useSelector(state => state.support.help);

  console.log(helpForm,"helpForm")
  useEffect(() => {
    dispatch(get_help());
  }, [helpForm]);

  return (
    <DefaultLayout>
<Breadcrumb pageName="Help" />
<div className="flex justify-end mb-4">
        <button
          onClick={() => setHelpForm(!helpForm)}
          className="bg-primary hover:bg-primary text-white font-bold py-2 px-4 rounded"
        >
          {helpForm ? 'Close Form' : 'Add Questions'}
        </button>
      </div>
<div className="bg-white p-4 rounded-[10px] shadow-lg">
{!helpForm ? <Help_Table help_data={help_data} /> : <Help_Form setHelpForm={setHelpForm}/>}
</div>


      {/* <Breadcrumb pageName="Help" />
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setHelpForm(!helpForm)}
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
        >
          {helpForm ? 'Close Form' : 'Add Questions'}
        </button>
      </div>
      {!helpForm ? <Help_Table help_data={help_data} /> : <Help_Form setHelpForm={setHelpForm}/>} */}
    </DefaultLayout>
  );
}
