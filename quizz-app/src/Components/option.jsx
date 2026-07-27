import react, { useRef } from "react";
import { useState } from "react";
import { questions } from "./questions.js";

import "./option.css";

function Option(){
        const[result,setResult]=useState(false);
        const [question,setQuestion]=useState(0);
        const questionHandler=()=>{
            option_array.forEach((option)=>{
                option.current.classList.remove("correct");
                option.current.classList.remove("wrong");
            });
            if(question<3){
                setLock(false);
                setQuestion(question+1);
            }
            else{
                setResult(true);
                
                
                setLock(false);
                setQuestion(0);
            }}
    let option1=useRef(null);
    let option2=useRef(null);
    let option3=useRef(null);
    let option4=useRef(null);
    let option_array=[option1,option2,option3,option4];   
    
    const[score,setScore]=useState(0);
    const[lock,setLock]=useState(false);
    const optionhandle=(e,op)=>{
        if(lock===false){
        if(op==questions[question].ans){
            e.target.classList.add("correct");
            setLock(true);
            setScore(score+1);
        }
        else{
            e.target.classList.add("wrong");
            setLock(true);
            option_array[questions[question].ans-1].current.classList.add("correct");

        }}}
        const paly=()=>{
            setResult(false);
            setScore(0);
            setQuestion(0);
        }
    
    return(
        <div className="option">
             
                {result?<>
                <h1>Your Score: {score}/4</h1>
                <button className="next-btn" onClick={()=>paly()}>PLAY</button></>:<>
                <div className="question">
               
                <h2 >{`Q${question + 1}: ${questions[question].question}`}</h2>
                </div>
               <button ref={option1} className="option-btn" onClick={(e) => optionhandle(e,1)} >{questions[question][1]}</button>
               <button ref={option2} className="option-btn" onClick={(e) => optionhandle(e,2)}>{questions[question][2]}</button>
                <button ref={option3} className="option-btn" onClick={(e) => optionhandle(e,3)}>{questions[question][3]}</button>
                <button ref={option4} className="option-btn" onClick={(e) => optionhandle(e,4)}>{questions[question][4]}</button>
                <button className="next-btn" onClick={()=>questionHandler()}>NEXT</button></>}
            

        </div>
    )
}
export default Option;