  import './App.css';
import { Routes, Route, NavLink} from 'react-router-dom'
import logo from './objectPic/up/solana.png'
import { AiOutlineDown} from 'react-icons/ai'
import Home from './homecomponents/Home';
import Learn from './learn/Learn';
import Footer from './homecomponents/Footer';
import BuildPages from './build/BuildPages';
import Network from './network/Network';
import Community from './community/Community';

function App() {
  return (
    <div className="App">
 q      <header className='x'>
        <section className='b'>
          <NavLink to='/' element={<Home />}>
            <img src={logo} alt="" />
          </NavLink>
        <nav className='x'>
          <NavLink to='/learn' >Learn <AiOutlineDown/></NavLink>
          <NavLink to='/build'>Build  <AiOutlineDown/></NavLink>
          <NavLink to='/network'>Network  <AiOutlineDown/></NavLink>
          <NavLink to='/community'>Community  <AiOutlineDown/></NavLink>
        </nav>
        </section>
      </header>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/learn' element={<Learn/>}></Route>
        <Route path='/build' element={<BuildPages/>}></Route>
        <Route path='/network' element={<Network/>}></Route>
        <Route path='/community' element={<Community/>}></Route>
      </Routes>
   <Footer/>
    </div>
  );
}

export default App;