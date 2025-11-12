import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<h1></h1>}/>
          <Route path="/" element=""/>
          <Route path="/" element=""/>
          <Route path="/" element=""/>
          <Route path="/" element=""/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App