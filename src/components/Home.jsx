import React, { useEffect, useState } from "react";
import UseFunction from "../CustomHook";
// import Cards from "./Cards";
export default function Home() {
  let { main, input, btnhere } = UseFunction();

  let [existNotes, funtionExistsNotes] = useState([]);

  let [deleteNotes, functionDeleteNotes] = useState(0);

  useEffect(() => {
    funtionExistsNotes(main);
  }, [main]);

  useEffect(() => {
    let get = JSON.parse(localStorage.getItem("notes"));
    if (get != null) {
      funtionExistsNotes(get);
    }
  }, [main]);

  function deleteNotesFunctionhere(parameter) {
    let get = JSON.parse(localStorage.getItem("notes"));
    // console.log(get)
    let djsnake = get.filter((element, index) => {
      return index + 1 != parameter;
    });
    // console.log(djsnake);
    localStorage.setItem("notes", JSON.stringify(djsnake));
    funtionExistsNotes(djsnake);
  }

  return (
    <>
      <div
        style={{
          textAlign: "center",
          padding: "1rem",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <h1>TheNote</h1>

        <input
          onChange={input}
          type="text"
          placeholder="Enter Notes Here!"
          style={{
            padding: "1rem 10rem",
            fontSize: "1.3rem",
            fontFamily: "arial",
            textAlign: "center",
          }}
        />

        <button
          onClick={btnhere}
          style={{ fontSize: "1.1rem", fontFamily: "arial", margin: "1rem" }}
        >
          Add Note
        </button>
      </div>

      <div
        className="container"
        style={{
          display: "flex",
          flexWrap: "wrap",
          color: "black",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {existNotes.length > 0
          ? existNotes.map((element, index) => {
              return (
                <div
                  class="card"
                  style={{ textAlign: "center", margin: "1rem" }}
                >
                  <a class="card1">
                    <p>{index + 1}</p>
                    <h1 class="small">{element}</h1>
                    <button
                      onClick={() => deleteNotesFunctionhere(index + 1)}
                      style={{ padding: "0.3rem 3rem" }}
                    >
                      Delete
                    </button>
                  </a>
                </div>
              );
            })
          : "No Notes Found!"}
      </div>
    </>
  );
}
