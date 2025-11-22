import { useContext } from "react";
import { Helper } from "../store/imp";
function Cards(){
    const{ans}=useContext(Helper);
    return <div >
        <h1>FIFA WORLD CUP FOOTBALLS </h1>
        {ans.map((item)=>(
            <div key={item}>
                <img src={item.url}/>
                <p>{item.name}</p>
                <p>{item.detail}</p>
                <p>{item.price}</p>
                </div>
           ))}
           
    </div>

}
export default Cards;