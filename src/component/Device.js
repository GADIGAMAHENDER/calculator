import React, {useRef}from 'react'
import {evaluate} from 'mathjs'

function Device() {
    const inputRef =useRef(null);
    const addToInputRef=(value)=>{
      if(inputRef.current){inputRef.current.value +=value;
      inputRef.current.style.backgroundColor='lightyellow'
      inputRef.current.style.color='black';
    }};
    const clearInput =()=>{
      if(inputRef.current)
        { inputRef.current.value="";
  inputRef.current.style.backgroundColor ='pink';
    }};
    const focus =()=>{
      if(inputRef.current){
      inputRef.current.style.backgroundColor ='white'
      
      } 
    };
    const blur=()=>{
      if(inputRef.current){
      inputRef.current.style.backgroundColor ='pink';
    }
    };
    
    // get explain brother
    const calculator =()=>{ 
        const redBus =inputRef.current.value;

     try{
        const result = evaluate(redBus);
        inputRef.current.value= result;
        inputRef.current.style.backgroundColor='lightgreen';
        inputRef.current.style.color='white';

     }catch(error){
        inputRef.current.value="Error";
        inputRef.current.style.backgroundColor='red';
        inputRef.current.style.color='white';
     }
    
    

    };
    
  return (
    <div >
        <label>CALCULATOR</label>
        <input type='text' ref={inputRef} onFocus={focus} onBlur={blur}  readOnly style={{backgroundColor:'pink'}}></input>
        <div>
            <button type="button" onClick={()=>addToInputRef("1")} >1</button>
            <button type="button" onClick={()=>addToInputRef("2")} >2</button>
            <button type="button" onClick={()=>addToInputRef("3")}>3</button>
            <button type="button" onClick={()=>addToInputRef("+")}>+</button>
            <button type="button" onClick={()=>addToInputRef("4")}>4</button>
            <button type="button" onClick={()=>addToInputRef("5")}>5</button>
            <button type="button" onClick={()=>addToInputRef("6")}>6</button>
            <button type="button" onClick={()=>addToInputRef("-")}>-</button>
            <button type="button" onClick={()=>addToInputRef("7")}>7</button>
            <button type="button" onClick={()=>addToInputRef("8")}>8</button>
            <button type="button" onClick={()=>addToInputRef("9")}>9</button>
            <button type="button" onClick={()=>addToInputRef("*")}>*</button>
            <button type="button" onClick={calculator}>=</button>
            <button type="button" onClick={clearInput}>clear</button>
            <button type="button" onClick={()=>addToInputRef("")}>0</button>
            <button type="button" onClick={()=>addToInputRef("/")}>/</button>

        </div>
      
    </div>
  )
}

export default Device


