import { useLocation } from "react-router-dom";
import API from "../../schemas/api";
import { useState , useEffect } from "react";
function Dashboard(){
    const location = useLocation();
    const[userdata,setUserdata] = useState("")
    const [count, setCount] = useState(0)
    //function displaydata(){
        //setUserdata(location.state);
        //console.log(userdata)
   // }
         useEffect(()=>{
        setUserdata(location.state)
        console.log(userdata)
    },[count])
    const checkendpoint = async()=>{
        const response = await API.get("/api/get")
        console.log(response.data);
    }

    return(
        <div>
            <h1>This content is from dashoard</h1>
            <button onClick={()=>checkendpoint()}>getinfo</button><br></br>
            <button onClick={()=>setCount(count+1)}>getinfo23</button>
        </div>
    )
}
export default Dashboard