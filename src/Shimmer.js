const Shimmer=()=>{
    return(
  <div className="restaurant-list mt-4 flex flex-wrap justify-center ">
   {Array(20).fill("").map((e,index)=>( <div className="  h-80 w-56 shadow-2xl  flex justify-center rounded-2xl bg-gray-300  m-3 " key={index}> 
    <div className=" bg-gray-300 h-40 w-52 mt-7 rounded-2xl shadow-lg"></div>
   

   </div>))}

  </div>
    )
}
export default  Shimmer;