import React, { useState } from "react";
function CrudApp() {
  const [name, setname] = useState("")
  const [surname, setsurname] = useState("")
  const [list, setlist] = useState([])

  const handleclick = ()=>{
      console.log(name);
        console.log(surname);
         setlist([...list , {name , surname}])
        setname('')
        setsurname('')
  }

  return (
   <div> 
   <h2>Craud Opration</h2>
   <input type="text" value={name} onChange={(e)=>setname(e.target.value)}/> <br /><br />
   <input type="text" value={surname} onChange={(e)=>setsurname(e.target.value)}/> <br /> <br />
   <button onClick={handleclick}>Submit</button>

     <table border={1}>
            <tr>
                  <td>name</td>
                  <td>surname</td>
            </tr>
            {
                list.map(( i ,index) => (
                    <tr>
                        <td>{i.name}</td>
                        <td>{i.surname}</td>
                    </tr>
                ))
            }
          </table>
   </div>

 
   
  );
}

export default CrudApp;
