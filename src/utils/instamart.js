import React, { useState } from 'react'
 const Section=({title,discription, isvisible, setisvisible})=>{
  
return(
  <div>
<div className='  text-orange-400 border-2 my-3 mb-3 ml-2 p-2 rounded-lg bg-yellow-100 shadow-lg'>
  <h1 className='font-bold text-2xl'>{title}</h1>
    
 { isvisible ?  (<button className='underline text-2xl' onClick={()=>setisvisible(false)}>Hide</button>):(<button className=' underline transition-all duration-1000' onClick={()=>setisvisible(true)}>Show</button>)}
 {isvisible && <p>{discription}</p>}

  </div>
  </div>
)
 }
const instamart = () => {
  const [sectionconfig, setsectionconfig]=useState("")
  return (
    <div className="pb-52">
      <h1 className='text-2xl p-2 m-2 text-orange-700 font-bold '>Instamart</h1>
<Section  title={"About Instamart"} discription={"Welcome to Instamart – Your one-stop shop for fresh groceries, delivered in minutes!"} isvisible={sectionconfig=="about"} setisvisible=
{()=>setsectionconfig("about")} />

<Section title={"Team Instamart"} discription={"Passion, innovation, and commitment – that’s what defines us"} isvisible={sectionconfig=="team"} setisvisible=
{()=>setsectionconfig("team")} />

<Section  title={"Carrer Instamart"} discription={"Together, we innovate, collaborate, and create the future!"} isvisible={sectionconfig=="carrer"} setisvisible=
{()=>setsectionconfig("carrer")} />
    </div>)}
export default instamart
