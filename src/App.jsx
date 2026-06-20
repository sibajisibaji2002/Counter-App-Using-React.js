import { useState } from 'react'

export const App = () => {
  const [count,setCount] = useState(0)

  function handleDec(){
    setCount(count-1)
  }
    function handleRest(){
    setCount(0)
  }
  function handleInc(){
    setCount(count+1)
  }



  return (
    <>
    <div className='bg-cyan-200 m-32 rounded-lg shadow-md'>
    <div className='text-center mt-52 text-3xl text-amber-600'>Counter App</div>
    <div className={`${count> 0 ? "text-lime-700":count < 0 ? "text-red-600": "text-slate-600"} mt-5 text-6xl text-center`}>{count}</div>
    <div className='text-center mt-5'> 
      <button className='m-2 p-2 text-white bg-gray-500 rounded-full hover:bg-red-600  hover:text-zinc-100 ' onClick={handleDec}>Dec</button>
      <button className='m-2 p-2 text-white bg-gray-500 rounded-full  hover:bg-neutral-400 hover:text-black' onClick={handleRest}>Reset</button>
      <button className='m-2 p-2  text-white bg-gray-500 rounded-full hover:bg-lime-600 hover:text-zinc-100' onClick={handleInc}>Inc</button>
      </div>
     </div>
    </>
  )
}
export default App