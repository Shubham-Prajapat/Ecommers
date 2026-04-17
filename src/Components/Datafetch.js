import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Datafetch = () => {
  const[data , setData] = useState([]);

  const fetchdata = async () =>{
    try{
      const response = await axios.get("https://fake-store-api.mock.beeceptor.com/api/users");
      setData(response.data);
    } catch(error){
      console.error(error);
    }
  };
  useEffect(() =>{
    fetchdata();
  },[]);

  return (
    <div className='fetch-data'>
      <h1>User List</h1>
      <div className='container'>
        <ul>
          {data.map((item) => (
            <li key={item.id}>
                <span>{item.user_id}</span>
                <h1>{item.username}</h1>
                <div>{item.email}</div>
                <div>{item.password}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Datafetch