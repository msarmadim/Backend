import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation ,useNavigate} from 'react-router-dom';

import Loader from './common/Loader';
// import PageTitle from './components/PageTitle';
import SignIn from './pages/Authentication/SignIn';
import SignUp from './pages/Authentication/SignUp';
import Calendar from './pages/Calendar';
import Dashboard_home from './pages/dashboard';

import Profile from './pages/Profile';
import Settings from './pages/Settings';
import AdminPosts from './pages/adminAddPost/admin_get_post'
import All_post from './pages/user_post_tables/all_post';
import Usertable from './pages/user_post_tables/users';
import DefaultLayout from './layout/DefaultLayout';
import Abouts from './pages/CmsPages/About';
import Privacy from './pages/CmsPages/Privacy';
import Termsconditions from './pages/CmsPages/Termsconditions';
import { ToastContainer } from 'react-toastify';
import { Account_setting } from './pages/account_setting';
import User_post from './pages/user_post_tables/user_post';
import Reports from './pages/Reports/reports';
import ChangePasswordPopup from './components/changePassword/ChangePasswordPopup';
import AddPost from './pages/adminAddPost/AddPost';
import Report_view from './pages/Reports/report_view';
import { Support } from './pages/support/support';
import { SupportView } from './pages/support/SupportView';
import { Help } from './pages/support/help/help';
import {ViewPostDetails} from './components/viewPostDetails/viewDetails'
import List from './pages/category/list';
import AddCategory from './pages/category/AddCategory';
import UserDetail from './pages/user_post_tables/UserDetails';
import ProjectDetail from './pages/user_post_tables/ProjectDetail';
import WorkerDetail from './pages/user_post_tables/WorkerDetail';
import RoleList from './pages/roles/RolesTable';
import AddRole from './pages/roles/AddRole';
import SafetyList from './pages/safetyCheckList/SafetyList';
import AddSafety from './pages/safetyCheckList/AddSafety';
import DelayList from './pages/delayCheckList/DelayList';
import AddDelay from './pages/delayCheckList/AddDelay';
import { TokenGet } from './utils/axios.config';


function App() {
  const token = TokenGet();
  const navigate = useNavigate();
  console.log(token,"::::::::::::::::::::");
  
  const [loading, setLoading] = useState(true);
  const { pathname } = useLocation();


  useEffect(() => {
    if (!token) {
      navigate("/"); // Redirect to home or login page
    }
  }, [token, navigate]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);
  

  return loading ? (
    <Loader />
  ) : (
    <>
      <Routes>
        <Route path="/users" element={<Usertable />} />
        <Route path="/userView/:id" element={<UserDetail />} />
        <Route path="/projectView/:id" element={<ProjectDetail />} />   
        <Route path="/workerView/:id" element={<WorkerDetail />} />      
        <Route path="/category" element={<List />} />
        <Route path="/roles" element={<RoleList />} />
        <Route path="/add_role" element={<AddRole />} />
        <Route path="/add_safety" element={<AddSafety />} />
        <Route path="/safety_checks" element={<SafetyList />} />
        <Route path="/add_delay" element={<AddDelay />} />
        <Route path="/delay_checks" element={<DelayList />} />
        <Route path="/create_category" element={<AddCategory />} />
        <Route path="/user_post" element={<All_post />} />
        <Route path="/user_post/:id" element={<User_post />} />
        <Route path="abouts_edit" element={<Abouts />} />
        <Route path="privacy_edit" element={<Privacy />} />
        <Route path="/termsconditions_edit" element={<Termsconditions />} />
        <Route path="/account_setting" element={<Account_setting />} />
        <Route path="/report" element={<Reports />} />
        <Route path="/create_post" element={<AddPost />} />
        <Route path="/view_report/:id" element={<Report_view />} />
        <Route path="/support" element={<Support />} />
        <Route path="/supportView/:id" element={<SupportView />} />
        <Route path='/help' element={<Help/>}/>
        <Route path='/admin_post' element={<AdminPosts/>}/>
        <Route path='/vew_post_details/:id' element={<ViewPostDetails/>}/>
        <Route 
          path="/Dashboard"
          element={
            <DefaultLayout>
              <Dashboard_home />
            </DefaultLayout>
          }
        />
        <Route path="changepassword/:id" element={<ChangePasswordPopup />} />
        <Route
          path="/"
          element={token? <Navigate to="/Dashboard"/>: <SignIn />}
        />

        <Route
          path="/calendar"
          element={
            <>
              {/* <PageTitle title="Calendar | TailAdmin - Tailwind CSS Admin Dashboard Template" /> */}
              <Calendar />
            </>
          }
        />
        {/* <Route
          path="/profile"
          element={
            <>
              <PageTitle title="Profile | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <Profile />
            </>
          }
        /> */}

        <Route
          path="/settings"
          element={
            <>
              {/* <PageTitle title="Settings | TailAdmin - Tailwind CSS Admin Dashboard Template" /> */}
              <Settings />
            </>
          }
        />
        {/* <Route
          path="/chart"
          element={
            <>
              <PageTitle title="Basic Chart | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              
            </>
          }
        /> */}

        <Route
          path="/auth/signup"
          element={
            <>
              {/* <PageTitle title="Signup | TailAdmin - Tailwind CSS Admin Dashboard Template" /> */}
              <SignUp />
            </>
          }
        />
      </Routes>

      <ToastContainer />
    </>
  );
}

export default App;
