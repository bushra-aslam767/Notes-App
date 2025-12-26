import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [title, settitle] = useState("");
  const [details, setdetails] = useState("");

  const [task, settask] = useState([])

  const deletenote=((idx)=>{
    const copytask = [...task]
    // console.log(copytask[idx])
    copytask.splice(idx,1)
   settask(copytask)
   

  })

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          // console.log(title);
          // console.log(details);

          const copyTask = [...task]
          copyTask.push({title , details})
          settask(copyTask)

          console.log(task)
          
          settitle("")
          setdetails('');
        }}

   
        
      >
        <div>
          <input
            type="text"
            placeholder="Enter Notes Title"
            value={title}
            onChange={(e) => {
              settitle(e.target.value);
            }}
          />

          <textarea
            type="text"
            placeholder="Write Details"
            value={details}
            onChange={(e) => {
              setdetails(e.target.value);
            }}
          />
          <button>Add Notes</button>
          <img src="notes.png.svg" />
        </div>
      </form>
      <div>
        <h1>Recent Notes</h1>
        <div>
        {task.map(function(elem , idx){
          return <div key={idx} className="card">
            <h3>{elem.title}</h3>
            <p>{elem.details}</p>

          <button onClick={()=>{
            deletenote(idx)

          }}>Delete</button>


          
          {/* <button onClick={()=>{
             const copytask = [...task]
             copytask.splice(idx , 1)
             settask(copytask)
          }}>delete</button> */}
            
          </div>
          
        })}
        </div>
      </div>
    </div>
  );
};

export default App;
