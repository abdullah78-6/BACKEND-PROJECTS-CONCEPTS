import { useContext } from "react";
import { Helper } from "../store/main";
function Page(){
    const {reg,setreg,Login,Createaccount,state,setstate,setname,setemail,setpassword,sign1,sign2}=useContext(Helper);
    return <div className="flex justify-center mt-10">
        <button  className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow-md hover:bg-blue-700" onClick={()=>setreg(true)}>LOGIN/SIGN-UP</button>
        
        {reg &&
            <div className="fixed inset-0 flex items-center justify-center bg-black/50">
                <div  className="bg-white p-6 rounded-xl shadow-xl w-[350px]">
            <button onClick={()=>setreg(false)} className="text-red-600 font-bold text-xl float-right">X</button>
            </div>
            <form onSubmit={state==="Login"?Login:Createaccount}  className="flex flex-col gap-4 mt-4" >
                
                {state==="Createacc"&&<div  className="flex flex-col gap-1">
                    <label className="font-semibold" htmlFor="name">enter-name</label>
                    <input  className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500" type="text"placeholder="enter-name" required onChange={(e)=>setname(e.target.value)}/>

                </div>
                
                
                }
                <div className="flex flex-col gap-1">
                    <label className="font-semibold" htmlFor="email">enter-email</label>
                    <input className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500" type="email"placeholder="enter-email" required onChange={(e)=>setemail(e.target.value)}/>
                </div>
                <div className="flex flex-col gap-1">
                    <label className="font-semibold" htmlFor="password">enter-password</label>
                    <input className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500" type="password"placeholder="enter-password" required onChange={(e)=>setpassword(e.target.value)}/>
                </div>
                {state==="Login"?<div className="text-sm text-gray-700">
                    <h1 className="mb-1 font-medium">IF YOU NOT HAVE ACCOUNT CREATE A NEW ACCOUNT</h1>
                    <button className="text-blue-600 underline hover:text-blue-800" onClick={()=>setstate("Createacc")}>CREATE-A-NEW ACCOUNT</button>

                </div>:<div>
                    
                    <button  className="text-blue-600 text-sm underline hover:text-blue-800" onClick={()=>setstate("Login")}>ALREADY HAVE A ACCOUNT</button>
                    </div>}
                {state==="Login"?<button type="submit" >Login</button>:<button  type="submit">SIGN-UP</button>}
                {state==="Createacc"?<h1 className="text-center text-red-600 font-semibold">{sign1}</h1>:<h1 className="text-center text-red-600 font-semibold">{sign2}</h1>}

            </form>
            </div>
            
            

        }

    </div>

}
export default Page;