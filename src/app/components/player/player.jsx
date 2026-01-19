"use client"

import dynamic from 'next/dynamic';

const ClientSideComponent = dynamic(() => import('../components/ClientSideComponent'), {
  ssr: false, // Isso garante que o componente só seja renderizado no cliente
});

import style from '@/app/components/player/player.module.css'
import { useState } from 'react'

export default function Player(props) {
    const [score, setScore] = useState(10)    
    
    function Increase() {
        if (score < 10) {
            setScore(score + 1)
        }
        
    }

    function Decrease() {
        if (score > 0) {
            setScore(score - 1)
        }
        
    }

    return (
        <>
            <div className={style.player} style={{backgroundColor: props.color}}>
                <input type="text" className={style.name} placeholder='Nome'/>
                <div className={style.score}>
                    <h1 className={style.points}>{score}</h1>
                    <div className={style.buttons}>
                        <input type="button" value="+" className={style.button} id={style.raise} onClick={() => Increase()}/>
                        <input type="button" value="-" className={style.button} id={style.decrease} onClick={() => Decrease()}/>
                    </div>
                </div>
            </div>
        </>
    )
}