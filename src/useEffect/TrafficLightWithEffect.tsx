import { useEffect, useState } from "react";

import {useTraffi} from '.../'
const colors = {
  red: 'bg-red-500 animate-pulse',
  yellow: 'bg-yellow-500 animate-pulse',
  green: 'bg-green-500 animate-pulse'
}

type TrafficLightColor = keyof typeof colors;

export const TrafficLightWithEffect = () => {


  const light=
  // const [light, setLight] = useState<TrafficLightColor>('red');
  // const [contador, setContador] = useState(5);

  // useEffect(() => {

  //   setTimeout(() => {
  //     setContador(contador - 1);

  //     if (contador === 0) {
  //       return;
  //     }



  //   }, 1000);


  // }, [contador, light]);

  // useEffect(() => {
  //   if (contador == 0) {
  //     setLight((prev) => {

  //       if (prev == 'red') {
  //         prev = 'yellow';
  //         setContador(5);
  //       }
  //       else if (prev == 'yellow') {
  //         prev = 'green';
  //         setContador(5);

  //       }
  //       else {
  //         prev = 'red';
  //         setContador(5);
  //       }
  //       return prev
  //     });
  //   }

  // }, [contador]);


  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4">
      <div className="flex flex-col items-center space-y-8">

        <h1 className="text-white text-2xl">Semaforo con useEffect</h1>
        <h2 className="text-white text-xl">{contador}</h2>

        <div className="w-64 bg-gray-700 rounded-full h-2">
          <div className="bg-blue-500 h-2 rounded-full transition-all duration-1000 ease-linear"
          style={{width:`${(contador/5)*100}%`}}
          >

          </div>
        </div>

        <div className={`w-32 h-32 ${light === 'red' ? colors[light] : 'bg-gray-500'} rounded-full`}></div>



        <div className={`w-32 h-32 ${light === 'yellow' ? colors[light] : 'bg-gray-500'} rounded-full`}></div>



        <div className={`w-32 h-32 ${light === 'green' ? colors[light] : 'bg-gray-500'} rounded-full`}></div>

        {/* Botón para cambiar el estado de la luz */}

      </div>
    </div>
  );
};