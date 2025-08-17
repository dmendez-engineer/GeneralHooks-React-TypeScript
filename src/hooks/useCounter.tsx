import React, { useState } from 'react'

const useCounter = ({initialValue=1}) => {
  
  const[counter,setCounter]=useState<number>(initialValue);
  

    const increment=()=>{
        setCounter(counter+1);
    }

    const decrement=()=>{
     
     if(counter<=1){
      return;
     }
      setCounter(counter-1);
    }

    return {

      counter:counter,

      increment:increment,
      decrement:decrement

  }
}

export default useCounter