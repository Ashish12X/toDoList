import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [toDo,setToDo]=useState([]);

  let add=toDo.map((v,i)=>{
    return(<List v={v} key={i} idx={i} toDo={toDo} setToDo={setToDo} />)
  })

  let list=(event)=>{
    let text=event.target.in.value;
    if(!(toDo.includes(text)) && text!==''){
      let finalList=[...toDo,text];
      setToDo(finalList);
      event.target.in.value="";
    }
    else{
      alert("Already in list or you didn't wrote anything.");
    }
    event.preventDefault();
  }

  return (
    <>
    <h1 className='text-center text-[4vh] font-bold my-[5vh] '>To Do List</h1>
    <h1 className='mb-[1vh] text-[2.5vh] text-center'>Add Work to your list</h1>
    <form className='flex justify-center items-center mt-[2vh]' onSubmit={list}>
      <input type="text" className='border rounded-[1vh] h-[5vh] w-[30vw]' name='in'/>
      <button className='border h-[5vh] ml-[2vw] rounded-[0.2vw] px-[1vw] '>ADD</button>
    </form>
    <div className='border rounded-[3vh] mt-[10vh] w-[80%] ml-[10%] minw-[20vh] '>
      <ul className='flex flex-col justify-center items-center '>
        {add}
      </ul>
    </div>
    </>
  )
}

export default App

function List({v,idx,toDo,setToDo}){
  let del=()=>{
    setToDo(toDo.filter((v,i)=>i!=idx));
  }
  let [sty,setSty]=useState(false);

  return(
  <li className={`h-[5vh] w-[50%] pl-[5vw] my-[2vh] text-[3vh] ${(!sty) ?"bg-black text-white":"line-through bg-yellow-300 text-red-500" }`} onClick={()=>setSty(!sty)}>{idx+1 +" "}{v}<span className='absolute right-[28vw] text-red-600 cursor-pointer' onClick={del} >&times;</span></li>
  )
}
