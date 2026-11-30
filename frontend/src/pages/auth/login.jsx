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
    <div >
        <h1>ProductReviews</h1>
        <p>honest review for the products...</p>
        <br></br>

        <form onSubmit={loginSubmit}>
            <label>UserName:</label>
            <input type ="text" required id ="username"placeholder="Enter your usnername." name="username" onChange={handleChange}/>
             <br></br>
              <br></br>
             <label>Email:</label>
            <input type ="email" required id = "email" placeholder="Enter your email id." name="email" onChange={handleChange}/>
            <br></br>
             <br></br>
            <label>Passcode:</label>
            <input type ="password" required id = "password" placeholder="Enter your Password." name="password" onChange={handleChange}/>
               <br></br>
                <br></br>
            <button type = "submit">Login</button>
        </form>
    </div>

);
}
export default Login;