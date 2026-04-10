import * as React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import { axisClasses } from '@mui/x-charts';
import { useDispatch } from 'react-redux';
import { Get_user_of_month } from '../../utils/thunkApis';
const customColors = () => {
  return (barIndex) => {
    return "white"; 
  }
};
const chartSetting = {
    yAxis: [
      {
        label: 'Number of Users',
      },
    ],

    // width: 900, 
    height: 300,
    sx: {
      [`.${axisClasses.left} .${axisClasses.label}`]: {
        transform: 'translate(-20px, 0)',
      },
      "& .MuiBarElement-root": {
        fill: "#035C00",
      },
    },
  };

// Dummy data for demonstration purposes
const userData = [
  { month: 'Jan', },
  { month: 'Feb', },
  { month: 'Mar', },
  { month: 'Apr', },
  { month: 'May', },
  { month: 'Jun',  },
  { month: 'Jul',  },
  { month: 'Aug',  },
  { month: 'Sep',  },
  { month: 'Oct',  },
  { month: 'Nov',  },
  { month: 'Dec',  },
];

export  function ChartComponent({user_count,selectedYear,setSelectedYear}) {
  const [data,setdata]=React.useState()
  const dispatch =useDispatch()
  
  const years = [2022, 2023, 2024]
  const user_0f_Data=user_count?.mergedResult

  const filter_data = React.useMemo(() => {
    if (user_0f_Data?.length > 0) {
      const updatedUserData = [...userData];
      user_0f_Data.forEach(element => {
        const monthIndex = element.month - 1; 
        if (monthIndex >= 0 && monthIndex < updatedUserData.length) {
          updatedUserData[monthIndex].users = element.signup_count ?? 0;
        }
      });
      return updatedUserData;
    }
    return null;
  }, [user_0f_Data]);



  const handleYearChange = (event) => {
    let value=event.target.value
    setSelectedYear(parseInt(event.target.value, 10));
    dispatch(Get_user_of_month(value))
    filter_data()
  };

  return (
    <div>
         <select value={selectedYear} className='w-full border-0 shadow-sm mb-3 bg-[#f1f1f1]' onChange={handleYearChange}>
        {years?.map(year => (
          <option key={year} value={year}>{year}</option>
        ))}
      </select>
      {selectedYear && (
        <p className='text-black text-[14px] font-bold'>Total Users for {user_count?.currentYear}: {!user_count?.currentYearUser?0:user_count?.currentYearUser[0]?.total_users}</p>
      )}
      <BarChart
      dataset={data?data:userData}
      className='w-full'
      colors={customColors()}
      xAxis={[{ scaleType: 'band', dataKey: 'month' }]}
      series={[{ dataKey: 'users', label: 'Users', valueFormatter: (value) => value }]}
    
      {...chartSetting}
    />
     
    </div>
   
  );
}
