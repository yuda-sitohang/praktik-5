import React from 'react';
import './App.css';
import EventDemo from './components/EventDemo'; // Perbaikan: path
import FormDemo from './components/FormDemo';   // Perbaikan: path

function App() {
  return (
    <div className="App">
      <h1>Praktik Penanganan Event dan Form Pertemuan 5</h1>
      <EventDemo />
      <FormDemo />
    </div>
  );
}

export default App;