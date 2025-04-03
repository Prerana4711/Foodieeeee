import { useState } from "react";
const profile=({name})=>{
const [count1,setcount1]=useState(0);
const [count2,setcount2]=useState(0);
    return(<>
        <h1>profile Functional Component {name +" "+ count1 + " "+ count2} </h1>
        <button onClick={()=>{setcount1(1);
             setcount2(10);}
             }>button</button>
        </>
       
    )
}
export default profile;