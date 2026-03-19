import React from 'react';
import "./App.css"
import Login from './component/Entry/Login';
import SignUp from './component/Entry/SignUp';
import FastHome from './component/ShowUp/FastHome';

const App = () => {
  return (
    <div>
      <FastHome></FastHome>
      {/* <Login></Login> */}
      <SignUp></SignUp>


    </div>
  );
};

export default App;