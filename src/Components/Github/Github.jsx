import React from 'react';
import {useState, useEffect } from 'react';

export default function Github (){
    const [data,setData]=useState([])
        useEffect (()=>{
        fetch('https://github.com/anmoldubey7797-jpg')
        .then(response =>response.json())
        .then(data =>{
           setData(data)
        })
    }
    ,[])
    return (
        <div className='p-4 bg-fuchsia-200 h-28 text-5xl '>
            Github Repositry :15
        </div>
    )
}