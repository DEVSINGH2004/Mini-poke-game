import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Game = () => {

    const [poke_img, setpoke_img] = useState('');
    const [poke_name, setpoke_name] = useState('');
    const [user_input, setuser_input] = useState('');
    const [score, setscore] = useState(0);
    const [life, setlife] = useState(3);
    const [highscore, sethighscore] = useState(0);
    
    let gameLogic = async () =>{
        let response = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=90")
        let rnd_num = Math.floor(Math.random()*90);
        setpoke_name(response.data.results[rnd_num].name);
        let poke_img_url = await axios.get(response.data.results[rnd_num].url);
        setpoke_img(poke_img_url.data.sprites.front_default);
        
    }

    let resetGame = () =>{
        setscore(0);
        setlife(3);
        sethighscore(0);
        setuser_input('');
    }


    let scoreHandler = () =>{

        
        
            if(poke_name.toLowerCase() == user_input.toLowerCase()){
            const newscore = score+1;
            setscore(newscore);
            if(newscore>highscore){
                sethighscore(newscore);
            }
        } else {
            const newlife = life - 1;
            setlife(newlife);
            if(life === 0){
            alert(`Game over! your final score is ${score}`);
            resetGame();
            return;
        }
        }

        setuser_input('');
        gameLogic();
        
    }

    useEffect(() => {
    gameLogic();
  }, []);
  
  return (
    <div className='h-screen bg-gray-600 text-white flex flex-col items-center justify-center gap-10'>
        <h1 className='text-2xl'>Guess The Pokemon</h1>
        <div className="flex items-center justify-between gap-2 bg-yellow-500 text-black p-3 rounded-sm">
            <h3 className='font-semibold text-xl'>High Score</h3>
            <h4 className='font-semibold text-xl'>{highscore}</h4>
        </div>
      <div className='flex items-center justify-between'>
        <img className='h-[200px] w-[200px]' src={poke_img} alt="wait a moment...." />
      </div>
      <div className="flex items-center justify-center gap-5">
        <div className="flex items-center justify-center gap-2 bg-emerald-500 rounded-sm p-2 ">
            <h3 className='text-2xl'><i className="ri-heart-fill"></i></h3>
            <h4>{life}</h4>
        </div>
        <input onChange={(e)=>{
            setuser_input(e.target.value);
        }} className='px-8 py-3 bg-yellow-500 text-white rounded border-none outline-none'  type="text" placeholder='Type Pokemon Name Here!' value={user_input}/>
        <button onClick={scoreHandler} className='rounded-full p-3 bg-red-500 text-white cursor-pointer active:scale-97'>Go</button>
      </div>
    </div>
  )
}

export default Game
