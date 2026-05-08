import React, { useState } from 'react'
import { useDispatch } from "react-redux";
import { userquery } from '../store/features/searchslice';

const searchbar = () => {

    let valuedispatch = useDispatch()

    const [inputvalue, setinputvalue] = useState('')

    function formsubmit(dets) {
        console.log('submitted!')
        dets.preventDefault();
        valuedispatch(userquery(inputvalue))
        setinputvalue('')
    }

    return (
        <div className='searchdiv w-full p-5'>

            <form onSubmit={(dets)=>{
                formsubmit(dets)    
            }} className='flex gap-5 w-full text-white justify-center items-center'>
                <input value={inputvalue} onChange={(dets) => {
                    setinputvalue(dets.target.value)
                }} className='text-2xl w-1/2 py-1 px-5 bg-blue-500 rounded capitalize' type="text" placeholder='enter something!' />

                <button type='submit' className='text-2xl py-1 px-5 bg-blue-500 rounded capitalize cursor-pointer text-white'>click!</button>
            </form>
            
        </div>
    )
}

export default searchbar