import { useContext } from "react";
import {Helper} from "../store/context.jsx";
function Sign(){
    const{Form,setemail,setname,setpassword,results}=useContext(Helper);
    return <div>
        <h1>ADD PROXY IN REACT PACKAGE .JSON AND USE A SAFE PORT </h1>
        <form onSubmit={Form}>
            <label htmlFor="name">ENTER-NAME</label>
            <input type='text' required placeholder="enter-name" onChange={(e)=>setname(e.target.value)}/>
            <label htmlFor="email">ENTER-EMAIL</label>
            <input type='email' required placeholder="enter-email" onChange={(e)=>setemail(e.target.value)}/>
            <label htmlFor="password">ENTER-PASSWORD</label>
            <input type='password' required placeholder="enter-password" onChange={(e)=>setpassword(e.target.value)}/>
            <button>SUBMIT</button>
            <h1>{results}</h1>

        </form>

    </div>

}
export default Sign;