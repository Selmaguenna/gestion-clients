import { useState } from 'react'

import './App.css'

function App() {
  const [client,setClient]=useState({
    nom:"",
    prenom:"",
    email:"",
    genre:""
  })
  const [clients,setClients]=useState([])
  const ajouter=()=>{
    if(!client.nom||!client.prenom||!client.email||!client.genre){
      alert("remplissez tout les champs");
      return
    }
    
      setClients([
        ...clients,
        {...client,
        id:Date.now()}
      ]);
   
    setClient({
    nom:"",
    prenom:"",
    email:"",
    genre:""
  })
        
  }
const modifier=(id)=>{
  const clt=clients.find(c=>id===c.id);
  if (!clt)return;
  setClient(clt)
    
  }
const enregistrerModif=()=>{
  setClients(clients.map(c=>(
     c.id===client.id?client:c
  )
   
    
  ))
   setClient({
    nom:"",
    prenom:"",
    email:"",
    genre:""
  })
      
}
const supprimer=(id)=>{
  setClients(clients.filter(c=>c.id!==id))

}

  return(
    <>
    nom: <input type='text' value={client.nom} onChange={(e)=>(setClient({...client,nom:e.target.value}))}/><br></br>
    prenom: <input type='text' value={client.prenom}   onChange={(e)=>(setClient({...client,prenom:e.target.value}))}/><br></br>
    email: <input type='email' value={client.email}  onChange={(e)=>(setClient({...client,email:e.target.value}))}/><br></br>
    genre: <input type='text' value={client.genre}  onChange={(e)=>(setClient({...client,genre:e.target.value}))}/><br></br>
    <button onClick={client.id?enregistrerModif:ajouter}>{client.id?"enregistrer":"ajouter"}</button>
    <h2>liste des clients</h2>
    <div><table border={"2px"}>
      <tr>
      <th>id</th><th>nom</th><th>prenom</th><th>email</th><th>genre</th>
      </tr>
      
        {clients.map(clt=>(
          <tr key={clt.id}>
          <td >{clt.id}</td>
          <td>{clt.nom}</td>
          <td>{clt.prenom}</td>
          <td>{clt.email}</td>
          <td>{clt.genre}</td>
          <td><button onClick={()=>modifier(clt.id)}>modfier</button></td>
          <td><button onClick={()=>supprimer(clt.id)}>supprimer</button></td>
          </tr>
        ))}
      </table>
    </div>
    </>
  )}


export default App
