import { useState } from "react";

function UseFunction() {
  let [inputstate, functionInputState] = useState("");

  let [main, functionMain] = useState([]);

  function input(e) {
    functionInputState(e.target.value);
  }

  function btnhere() {
    console.log(inputstate);
    if (inputstate.trim()) {
    functionMain((old) => [...old, inputstate]);

    let get = JSON.parse(localStorage.getItem("notes"));

      if (get == null) {
        get = [];
        get.push(inputstate);
        let store = localStorage.setItem("notes", JSON.stringify(get));
      } 
      
      else {
        get.push(inputstate);
        let store = localStorage.setItem("notes", JSON.stringify(get));
      }
    }
  }

  return { inputstate, main, input, btnhere };
}

export default UseFunction;
