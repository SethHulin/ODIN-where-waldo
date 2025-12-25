import { random, shuffle } from 'lodash';
import React, { useEffect, useRef } from 'react'
import { useState } from 'react'

export default function Game({ setGame }) {

    const [images, setImages] = useState(null);
    const [remainingObjects, setremainingObjects] = useState(null);
    const refs = useRef([]);
    const [score, setScore] = useState(0);
    const [time, setTime] = useState(0);
    const [tId, setTid] = useState(null);
    const [restart, setRestart] = useState({});

    useEffect(() => {
        let imgs = [];
        for (let i = 1; i < 100; i++) { imgs.push(i) }
        imgs = shuffle(imgs);
        let remainingObjects = [];
        while (remainingObjects.length != 5) {
            let num = random(1, 99);
            if (!remainingObjects.includes(num)) remainingObjects.push(num);
        }
        setImages(imgs);
        setremainingObjects(remainingObjects);
        let tId = setInterval(() => {
            setTime(s => s + 1);
        }, 1000)
        setTid(tId);
        return () => {
            clearInterval(tId);
        };

    }, [restart])
    if (!images) return <h1>Loading....</h1>

    function handleClick(e) {
        let image = e.target;
        let id = image.id;

        if (!remainingObjects.includes(Number(id))) {
            image.classList.add('shake');
            image.addEventListener('animationend', () => {
                image.classList.remove('shake');
            })
            return;
        }

        image.classList.add('fall');
        refs[id].classList.add('hide');
        setScore(s => s + 1);
        image.addEventListener('animationend', () => {

        })
    }
    function handleReset() {
        setImages(null);
        setScore(0);
        setTime(0);
        setTid(null);
        setRestart({});
    }
    if (score == 1) clearInterval(tId);

    return (
        <>
            {score == 1 &&
                <div className="window">
                    <h2>good job you finished in {time} Seconds </h2>
                    <button onClick={handleReset} className='button'>Restart Game</button>
                </div>
            }
            <h1>You need to find these 5 Objects </h1>
            <div className="objects-list">
                {remainingObjects.map((i) => {
                    return <img ref={e => refs[i] = e} key={i} src={`/image${i}.png`} width={40} height={40} alt="" />

                })}
            </div>
            <h2>current Score : {score}</h2>
            <h2>timer {time}</h2>
            <div className="board">
                {images.map((i) => {
                    return <img id={i} onClick={handleClick} key={i} src={`/image${i}.png`} width={42} height={42} alt="" />

                })}
            </div>
        </>

    )
}
