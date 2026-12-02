import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from '../../schemas/api'
function Login(){
    //const[username,setUsername]=useState("");
    //const[email,setEmail]=useState("");
    //const[password,setPassword]=useState("");
    
    const navigate = useNavigate()
    const location = useLocation()
    const registerdata = location.state

    const[formdata,setFormdata] = useState({
        username:"",
        email:"",
        password:""

    })

    function handleChange(e){
        e.preventDefault();
        setFormdata({
            ...formdata,
            [e.target.name]:e.target.value
        })
    }





  const loginSubmit = async (event) => {
        event.preventDefault();
        try{
            const response = await API.post("/api/users/login", formdata)
            if(response.data.success === true){
                alert("login success");
                navigate("/dashboard",{state: response.data.user})
            }
        } catch(error){
            console.log(error.response.data);
        }
    };

return(
    <div className="min-h-screen flex items-center justify-center bg-[#E8EFF7] p-4">
     <div  className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">ProductReviews</h1>
        <p className="text-center text-gray-500 text-sm mb-6">honest review for the products...</p>
        <br></br>

        <form onSubmit={loginSubmit}>
            <label className="block text-gray-700 font-medium mb-2">UserName:</label>
            <input type ="text" required id ="username"placeholder="Enter your usnername." name="username" onChange={handleChange} className="w-11/12 border rounded-full p-2"/>
             <br></br>
              <br></br>
             <label>Email:</label>
            <input type ="email" required id = "email" placeholder="Enter your email id." name="email" onChange={handleChange} className="w-11/12 border rounded-full p-2"/>
            <br></br>
             <br></br>
            <label>Passcode:</label>
            <input type ="password" required id = "password" placeholder="Enter your Password." name="password" onChange={handleChange} className="w-11/12 border rounded-full p-2"/>
               <br></br>
                <br></br>
            <button type = "submit"  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg">Login</button>
        </form>
        </div>
    </div>

);
}

export default Login