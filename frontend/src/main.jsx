import React, {useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
function App(){
 const [tasks,setTasks]=useState([]), [title,setTitle]=useState(''), [error,setError]=useState('');
 async function request(path='',options={}){const r=await fetch('/api/tasks'+path,options);if(!r.ok)throw new Error('Request failed: '+r.status);return r.status===204?null:r.json();}
 async function load(){setTasks(await request());}
 async function act(fn){try{setError('');await fn();await load();}catch(e){setError(e.message);}}
 useEffect(()=>{act(async()=>{});},[]);
 return <main><h1>Task Manager</h1><p>Three-tier application</p><form onSubmit={e=>{e.preventDefault();act(async()=>{await request('',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title})});setTitle('');});}}><input required maxLength={200} value={title} onChange={e=>setTitle(e.target.value)} placeholder="Enter a task"/><button>Add task</button></form>{error&&<p role="alert">{error}</p>}<ul>{tasks.map(t=><li key={t.id}><label><input type="checkbox" checked={t.completed} onChange={()=>act(()=>request('/'+t.id,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({completed:!t.completed})}))}/><span className={t.completed?'done':''}>{t.title}</span></label><button onClick={()=>act(()=>request('/'+t.id,{method:'DELETE'}))}>Delete</button></li>)}</ul></main>;
}
createRoot(document.getElementById('root')).render(<App/>);
