'use client';
import styles from './Center.module.css';
import { pokeloader,PokemonInfo } from '../api/email/route';
import { useState,useRef } from 'react';
import Image from 'next/image';
export default function Center(){

  const [player,setPlayer]=useState<PokemonInfo|null>(null);
  const [bot,setBot]=useState<PokemonInfo|null>(null);
  const [level,setLevel]=useState(1); // there is 4 levels and get reseted
  const [loading,setLoading]=useState(false);
  const [winneris,setWinneris]=useState(false);
  const [side,setSide]=useState('');
  const musicRef = useRef<HTMLAudioElement | null>(null);
  const StartPlay=()=>{
    setLoading(true);
    setTimeout(() => {
        setLoading(false);
    }, 3000);
      setLevel(prev=>prev+1);
  }
  const chooseCard=async(name:string)=>{
        setLoading(true);
    setTimeout(() => {
        setLoading(false);
    }, 3000);
    setLevel(prev=>prev+1);
    const p = await pokeloader();
    const b = await pokeloader();
    if(name==='left'){
      setSide('left');
      setPlayer(p);
      setBot(b);
    }
    else{
      setSide('right');
      setPlayer(b);
      setBot(p);
    }
  }//player if he choose left he will get player stats right will get bot stats
  const powercalc=(health:number,damage:number,level:number)=>{
    return (health*2)+(damage*2)+level;
  }
  const Fight=(p1:PokemonInfo,p2:PokemonInfo)=>{
    setLoading(true);
    musicRef.current?.play();
    setTimeout(() => {
        setLoading(false);
    }, 7000);
    setLevel(prev=>prev+1);
    const power1 =powercalc(p1.health,p1.damage,p1.level);
    const power2 =powercalc(p2.health,p2.damage,p2.level);
    if(power1>power2){
      if(side==='left'){
        setWinneris(true);
      }
    }
    else{
      if(side==='right'){
        setWinneris(true);
      }
    }

  }
  const Ending=()=>{
    setWinneris(false);
    setLevel(1);
    setPlayer(null);
    setBot(null);
    setLoading(true);
    setTimeout(() => {
        setLoading(false);
    }, 1000);
  }
  return(
    <div className={styles.container}>
            <audio ref={musicRef} src="/sound.mp3" style={{ display: 'none' }} />

      {
        loading&&<div className={styles.loading}><h3 className={styles.loadingtxt}>Loading ...</h3></div>
      }
      
      {level===1&&!loading&&
      <div className={styles.boxlevel1}>

              <h2 className={styles.title}>Pokemon Battel</h2>
              <p className={styles.undertitel}>You will play against bot 🤖 and you will choose your own card blind by luck</p>
                <p><strong className={styles.goodluck}>Good Luck !</strong></p>
                <button className={styles.startPlay} onClick={StartPlay}>Start Playing</button>
      </div>}

      {level===2&&!loading&&
      <div className={styles.boxlevel2}>
            <h3 className={styles.titlechoose}>Choose your card and remeber its all by luck</h3>
                              <p className={styles.miniunder}>Left or right</p>
                              <div className={styles.minibox1}>
                              <div className={styles.cardblind}>
                              </div>
                              <button onClick={()=>chooseCard('left')} className={styles.buttonleft}>Left</button>
                              </div>
                              <div className={styles.minibox2}>
                              <div className={styles.cardblind}>
                              </div>
                              <button onClick={()=>chooseCard('right')} className={styles.btnright}>Right</button>
                              </div>
      </div>}

      {level===3&&player&&bot&&!loading&&
      <div className={styles.boxlevel3}>
        
        <div className={styles.playersbox}>
          <div className={styles.imguper}>
            <Image src={player?.picture} alt='Pokemonlogo' width={80} height={80}/>
          </div>
          <p className={styles.txt}>Name: <strong className={styles.blue}>{player?.name}</strong></p>
          <p className={styles.txt}>Level: <strong className={styles.blue}>{player?.level}</strong></p>
          <p className={styles.txt}>Health: <strong className={styles.blue}>{player?.health}</strong></p>
          <p className={styles.txt}>Damage: <strong className={styles.blue}>{player?.damage}</strong></p>
          <p className={styles.txt}>Type: <strong className={styles.blue}>{player?.type}</strong></p>
        </div>
        <div className={styles.btwplayers}>
        <p className={styles.midtextbox}>🆚</p>
        <button className={styles.minibtnbtw} onClick={()=>Fight(player,bot)}>Fight</button>
        </div>
        <div className={styles.playersbox}>
          <div className={styles.imguper}>
            <Image src={bot?.picture} alt='Pokemonlogo' width={80} height={80}/>
          </div>
       <p className={styles.txt}>Name: <strong className={styles.blue}>{bot?.name}</strong></p>
          <p className={styles.txt}>Level: <strong className={styles.blue}>{bot?.level}</strong></p>
          <p className={styles.txt}>Health: <strong className={styles.blue}>{bot?.health}</strong></p>
          <p className={styles.txt}>Damage: <strong className={styles.blue}>{bot?.damage}</strong></p>
          <p className={styles.txt}>Type: <strong className={styles.blue}>{bot?.type}</strong></p>
        </div>

      </div>
      }

      {level===4&&!loading&&
      <div className={styles.winnerbox}>
          <h3 className={styles.titleswn}>Winner is: {winneris ? 'YOU':'BOT'}</h3>
          <p className={styles.congrats}>{winneris?'You did amazing':'Good luck next time'}</p>
          <button className={styles.btnwinner} onClick={Ending}>Play Again</button>
      </div>
      }


    </div>
  )
}