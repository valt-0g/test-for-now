import { memo,useEffect, useState } from 'react';

const Data = () => {
const [data , setData ] = useState()
const userId= 2
    useEffect(()=>{
const controller = new AbortController()
    const fetchuser = async()=>{

        try {
            const user = await fetch(`https://dummyjson.com/products/${userId}`)
            const userdata = await user.json()
           
            setData(userdata.title)
        } catch (error) {
            console.error(error.message)
        }
        return ()=>{
            controller.abort()
        }
    }
    fetchuser()
},[userId])

  return (
    <div>
      <h1>{data}</h1>
    </div>
  );
};

export default Data;