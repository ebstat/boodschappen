import { useState } from 'react'
import { GroupSelector } from './components/GroupSelector'
import { GroceryList } from './components/GroceryList'
import { SmartAddInput } from './components/SmartAddInput'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <h1>Grocery List</h1>
      <GroupSelector />
      <GroceryList />
      <SmartAddInput />
    </div>
  )
}

export default App
