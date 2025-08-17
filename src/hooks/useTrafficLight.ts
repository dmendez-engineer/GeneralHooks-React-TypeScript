
import { useEffect, useState } from "react";

const colors = {
  red: 'bg-red-500 animate-pulse',
  yellow: 'bg-yellow-500 animate-pulse',
  green: 'bg-green-500 animate-pulse'
}

type TrafficLightColor = keyof typeof colors;


export const useTrafficLight=()=>{

 const [light, setLight] = useState<TrafficLightColor>('red');
  const [contador, setContador] = useState(5);

  useEffect(() => {

    setTimeout(() => {
      setContador(contador - 1);

      if (contador === 0) {
        return;
      }



    }, 1000);


  }, [contador, light]);

  useEffect(() => {
    
    if (contador == 0) {
      
        setLight((prev) => {

        if (prev == 'red') {
          prev = 'yellow';
          setContador(5);
        }
        else if (prev == 'yellow') {
          prev = 'green';
          setContador(5);

        }
        else {
          prev = 'red';
          setContador(5);
        }
        return prev
      });
    }

  }, [contador]);

  return {
    light:light,
    contador:contador

};

}