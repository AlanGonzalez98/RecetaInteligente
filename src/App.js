import React from 'react';
import CustomNavbar from './components/Navbar';
import RecipeList from './components/RecipeList';
import './index.css';

function App() {
  return (
    <div className="App">
      <CustomNavbar />
      <RecipeList />
    </div>
  );
}

export default App;
