import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Intro from "./pages/Intro";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import AdminDashboard from "./pages/AdminDashboard";
import DriverDashboard from "./pages/DriverDashboard";
import AllTrucks from "./pages/AllTrucks";
import EditTruck from "./pages/EditTruck";
import AddTruck from "./pages/AddTruck";
import AllDriver from "./pages/AllDriver";
import EditDriver from "./pages/EditDriver";
import AddDriver from "./pages/AddDriver"
import AllLoads from "./pages/AllLoads";
import EditLoad from "./pages/EditLoad";
import AddLoad from "./pages/AddLoad";

function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path = "/" element={<Intro/>}/>
      <Route path = "/login" element={<Login/>}/>
      <Route path = "/signup" element={<SignUp/>}/>
      <Route path = "/admindashboard" element={<AdminDashboard/>}/>
      <Route path = "/driverdashboard" element={<DriverDashboard/>}/>
      <Route path = "/alltrucks" element={<AllTrucks/>}/>
      <Route path = "/edittruck/:id" element={<EditTruck/>}/>
      <Route path = "/addtruck" element = {<AddTruck/>}/>
      <Route path = "/alldrivers" element = {<AllDriver/>}/>
      <Route path = "/editdriver/:id" element = {<EditDriver/>}/>
      <Route path = "/adddriver" element = {<AddDriver/>}/>
      <Route path = "/allloads" element = {<AllLoads/>}/>
      <Route path = "/editload/:id" element={<EditLoad/>}/>
      <Route path = "/addload" element = {<AddLoad/>}/>
    </Routes>
  </BrowserRouter>
  );
}

export default App;