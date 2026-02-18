import React, { useState } from 'react';

export default function Form(props) {
  const [text, setText] = useState('');

  const handleUpClick = () => {
    console.log("Uppercase was clicked");
    setText(text.toUpperCase());
    props.showAlert("Converted to Uppercas","success");
  };

    const handleLoClick = () => {
    console.log("Lowercase was clicked");
    setText(text.toLowerCase());
    props.showAlert("Converted to Lowercas","success");
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };  
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    props.showAlert("Copied to clipboard!", "success");
  };

  const handleClearClick = () => {
    console.log("Clear was clicked");
    setText("");
    props.showAlert("Text was Clear","success");
  }

const handleExtraSpaces = () => {
let newText = text.split(/[ ]+/);
setText(newText.join(" "));
props.showAlert("Extra spaces removed!", "success");
}
  return (
    <>
      <div className="container mb-3 my-5" style={{color: props.mode==='dark'?'white':'#42743'}}>
        <h2>{props.heading}</h2>

        <textarea className="form-control w-100" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'white':'#42743', color: props.mode==='dark'?'white':'#42743'}} id="exampleFormControlTextarea1" rows="8" placeholder='Enter Message'/>
        <br/>
        <button disabled={text.length===0} className="btn btn-primary mx-2 my-2" onClick={handleUpClick}>Convert To Uppercase</button>
        <button disabled={text.length===0} className="btn btn-primary mx-2 my-2" onClick={handleLoClick}>Convert To Lowercase</button>
        <button disabled={text.length===0} className="btn btn-primary mx-2 my-2" onClick={handleClearClick}>Clear Text</button>
        <button disabled={text.length===0} className="btn btn-primary mx-2 my-2" onClick={handleCopy}>Copy Text</button>
        <button disabled={text.length===0} className="btn btn-primary mx-2 my-2" onClick={handleExtraSpaces}>Remove Extra Spaces</button>
      </div>
      <div className="container mb-5">
        <h2>Your Text Word And Characters</h2>
        <p>{text.split(/\s+/).filter((element)=>{return element.length!==0}).length} Word And {text.length} Characters</p>
        <p>{0.008 * text.split(" ").filter((element)=>{return element.length!==0}).length} Minutes Read</p>
        <h2>Preview</h2>
        <p>{text.length>0?text:"Enter Somrthing in the textbox aboveto preview it here"}</p>
      </div>
    </>
  );
}
