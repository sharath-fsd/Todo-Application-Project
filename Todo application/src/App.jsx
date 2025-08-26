import Header from './components/Header';
import Footer from './components/Footer';
import Content from './components/Content';
import { createContext, useState } from 'react';

export let UserContext = createContext()


function App() {
  let  [ user ,setUser ] = useState ( { uName : "Sharath" , age : 20 , email : "sahrath@gmail.com"}) //Context API is very Important to All application
  

  // console.log(UserContext);
  
  
  return (
      <UserContext.Provider value={ {user}}>

    <div className='app'>
      <Header  />
      <Content />
      <Footer />
    </div>

      </UserContext.Provider>
  );
}

export default App;
