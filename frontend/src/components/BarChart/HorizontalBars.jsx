import * as React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import { axisClasses } from '@mui/x-charts/ChartsAxis';
import { Get_user_of_month } from '../../utils/thunkApis';
import { useDispatch, useSelector } from 'react-redux';
import getAxiosInstance from '../../utils/axios.config';

let dataset = [
  {
    month: 'Jan',
  },
  {
    month: 'Feb',
  },
  {
    month: 'Mar',
  },
  {
    month: 'Apr',
  },
  {
    month: 'May',
  },
  {
    month: 'June',
  },
  {
    month: 'July',
  },
  {
    month: 'Aug',
  },
  {
    month: 'Sept',
  },
  {
    month: 'Oct',
  },
  {
    month: 'Nov',
  },
  {
    month: 'Dec',
  },
];

const valueFormatter = (value) => `${value}`;

const chartSetting = {
  yAxis: [
    {
      label: 'No. of Users',
      scale: { type: 'linear', min: 0, max: 10 }
    },
  ],
  series: [{ dataKey: 'users', label: 'Users', valueFormatter }],
  height: 300,
  sx: {
    [`& .${axisClasses.directionY} .${axisClasses.label}`]: {
      transform: 'translateX(-10px)',
    },
  },
};


export function HorizontalBars() {
  const dispatch = useDispatch()
  const [count,setCount] = React.useState(0)
 
  let users = useSelector((state) => state.user.user_of_month);
  let total_user = useSelector((state) => state.user.totalUser);



  dataset.forEach((item, index) => {
    const monthData = users.find(data => data.month == index + 1);
    item.users = monthData ? monthData.count : 0;
});



  const years = [2022, 2023, 2024]

  const [selectedYear, setSelectedYear] = React.useState(years[years.length - 1])

  
  const handleYearChange = async (event) => {
    let value = event.target.value
    setSelectedYear(value);
    dispatch(Get_user_of_month(value))
    if (users?.length == 0) {
      // Set all users in dataset to 0
      dataset.forEach(data => {
        data.users = 0;
      });
    } else {
      users.forEach(userCount => {
        const monthIndex = parseInt(userCount.month) - 1; // Month indices start from 0
        dataset[monthIndex].users = userCount.count;
      });
    }
    console.log(dataset);
  };

  


  return (
    <div style={{ width: '100%', }} className='p-4'>
      <h1 className='text-2xl pl-5 pt-[15px] text-[#333]'><b>Yearly Overview</b></h1>
      <div className='flex justify-between'>
     
      {selectedYear && (
        <p className='text-black text-[14px] font-bold ml-6'>Total Users for {selectedYear}: {total_user}</p>
      )}
       <select value={selectedYear} className='w-full max-w-[100px] rounded-[5px] text-[14px] text-[#000]  border mb-3 bg-[#fff];'  onChange={handleYearChange}>
        {years?.map(year => (
          <option key={year} value={year}>{year}</option>
        ))}
      </select>
      </div>

      <BarChart
        dataset={dataset}
        colors={['#035C00']}
        xAxis={[
          { scaleType: 'band', dataKey: 'month' },
        ]}
        {...chartSetting}
      />
    </div>
  );
}
