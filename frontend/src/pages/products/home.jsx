import { useNavigate } from "react-router-dom";
function Home(){

    const navigate = useNavigate();
    return(
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#E8EFF7]">
            <h1 className="text-2xl mb-6">This is home page</h1>
            <button className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700" type="button" onClick={()=>navigate("/login")} >sign in</button>
            <br>
            </br>
            <button className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 mt-4" type="button" onClick={()=>navigate("/register")}>sign up</button>
        </div>
    )
}
export default Home