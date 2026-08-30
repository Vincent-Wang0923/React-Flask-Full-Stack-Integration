import React, { useState } from 'react';
function App() {
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [input3, setInput3] = useState('');
  const [responseMsg, setResponseMsg] = useState('');
  const handleButton1Click=async()=>{
    try {
      const res = await fetch(`http://localhost:5000/api/task1?param1=${input1}`);
      setResponseMsg(await res.text());
    } 
    
    catch (error) {
      setResponseMsg("Error: Server connection failed");
    }

  };

  const handleButton2Click=async()=>{
    try {
      const res = await fetch(`http://localhost:5000/api/task2?param=${input3}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body: input2 }),
      });
      setResponseMsg(await res.text());
    } 
    
    catch (error) {
      setResponseMsg("Error: Server connection failed");
    }
    
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h2>Week 4</h2>
      <div style={{ marginBottom: '10px' }}>
        <label>GET param: </label>
        <input value={input1} onChange={(e) => setInput1(e.target.value)} />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>POST body: </label>
        <input value={input2} onChange={(e) => setInput2(e.target.value)} />
      </div>
      <div style={{ marginBottom: '20px' }}>
        <label>POST param: </label>
        <input value={input3} onChange={(e) => setInput3(e.target.value)} />
      </div>
      <button onClick={handleButton1Click} style={{ marginRight: '10px' }}>Send GET</button>
      <button onClick={handleButton2Click}>Send POST</button>
      <div style={{ marginTop: '30px', padding: '15px', background: '#f5f5f5' }}>
        <strong>Server Response: </strong>
        <span style={{ color: '#0066cc', marginLeft: '10px' }}>{responseMsg}</span>
      </div>
    </div>
  );
}
export default App;