import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import Dashboard from "./pages/dashboard/dashboard";
import Home from "./pages/products/home";
import Admindashboard from "./pages/admin/admimdashboard";
import Details from "./pages/admin/adminuserdetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register/>} />
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path = "/admindashboard" element={<Admindashboard/>}/>
        <Route path = "/adminuserdetails" element={<Details/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;