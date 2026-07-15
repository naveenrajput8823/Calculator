import React, { useState } from 'react'
import './calculator.css'

const Calculator = () => {
  const [display, setDisplay] = useState("0");

  const handleClick = (value) => {
    if (display === "0") {
      setDisplay(value);
    } else {
      setDisplay(display + value);
    }
  };

  
  const clearDisplay = () => {
    setDisplay("0");
  };

  
  const deleteLast = () => {
    if (display.length === 1) {
      setDisplay("0");
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  const calculate = () => {
    try {
      setDisplay(eval(display).toString());
    } catch {
      setDisplay("Error");
    }
  };
 
  return (
    <>
      <div className='calc'> 
        <section className='display'>
          <div className='display-text'>{display}</div>
        </section>
        <div className='calculator'>
          <button className='btn' onClick={clearDisplay}>AC</button>
          <button className='btn' onClick={() => handleClick("%")}>%</button>
          <button className='btn' onClick={deleteLast}>DEL</button>
          <button className='btn' onClick={() => handleClick("/")}>/</button>
          <button className='btn' onClick={() =>handleClick("7")}>7</button>
          <button className='btn' onClick={() =>handleClick("8")}>8</button>  
          <button className='btn' onClick={() =>handleClick("9")}>9</button>  
          <button className='btn' onClick={() =>handleClick("*")}>*</button>
          <button className='btn' onClick={() =>handleClick("4")}>4</button>
          <button className='btn' onClick={() =>handleClick("5")}>5</button>
          <button className='btn' onClick={() =>handleClick("6")}>6</button>      
          <button className='btn' onClick={() =>handleClick("-")}>-</button>  
          <button className='btn' onClick={() =>handleClick("1")}>1</button>
          <button className='btn' onClick={() =>handleClick("2")}>2</button>
          <button className='btn' onClick={() =>handleClick("3")}>3</button>
          <button className='btn' onClick={() =>handleClick("+")}>+</button> 
          <button className='btn' onClick={() =>handleClick("00")}>00</button> 
          <button className='btn' onClick={() =>handleClick("0")}>0</button>
          <button className='btn' onClick={() =>handleClick(".")}>.</button>
          <button className='btn equal' onClick={calculate}>=</button>    
         </div>
      </div>
    </>
  )
}

export default Calculator
