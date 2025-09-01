import React from 'react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom';
// import navbar from './navbar.css';
import navbar from './navbar.module.css'
import { login } from '../store/slice'
import {useDispatch, useSelector} from 'react-redux'




export const Navbar = () => {
  // const dispatch = useDispatch()
  const user = useSelector(state=>state.user);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
    // let [check, setCheck] = useState(true);

    // const handleLoginLogout = () => { setIsLoggedIn(check === false ? true : false); setCheck(check === true ? false : true); }
    const handleLoginLogout = () => { console.log(`useSelector: `, user)}

  return (
    <>
      <nav className='nav-bar' style={{ backgroundColor: 'rgb(255, 170, 0)' }}>
        <div>
          <NavLink className='navlink' to='/' >Home</NavLink>&nbsp;
          <NavLink className='navlink' to='/signup' >Signup</NavLink>&nbsp;
          <NavLink className='navlink' to='/login' >
            <button className={navbar.loginNav} onClick={handleLoginLogout}>
              {/* {isLoggedIn === true ? 'Login' : 'Logout'} */}
            </button></NavLink>&nbsp;

        </div>

        <div>
          <NavLink className='navlink' to='/private' >Private</NavLink>&nbsp;
          <NavLink className='navlink' to='/personal' >Personal</NavLink>&nbsp;
          <NavLink className='navlink' to='/public' >Public</NavLink>&nbsp;
          <NavLink className='navlink' to='/global' >Global</NavLink>&nbsp;

        </div>

        <div>
          <NavLink className='navlink' to='/private' >Fire</NavLink>&nbsp;
          <NavLink className='navlink' to='/personal' >Water</NavLink>&nbsp;
          <NavLink className='navlink' to='/public' >Air</NavLink>&nbsp;
          <NavLink className='navlink' to='/global' >Earth</NavLink>&nbsp;

        </div>







      </nav>

    </>
  )
}


{/* <NavLink style={navbar} to='/' ><button className={navbar.homeNav}>Home</button></NavLink>&nbsp;
        <NavLink style={navbar} to='/signup' ><button className={navbar.signupNav}>Signup</button></NavLink>&nbsp;
        <NavLink style={navbar} to='/login' ><button className={navbar.loginNav}>Login</button></NavLink>&nbsp;

        <NavLink style={navbar} to='/private' ><button className={navbar.privateBtn}>Private</button></NavLink>&nbsp;
        <NavLink style={navbar} to='/personal' ><button className={navbar.personalBtn}>Personal</button></NavLink>&nbsp;
        <NavLink style={navbar} to='/public' ><button className={navbar.publicBtn}>Public</button></NavLink>&nbsp;
        <NavLink style={navbar} to='/global' ><button className={navbar.globalBtn}>Global</button></NavLink>&nbsp; */}

{/* <NavLink id='fireNav' style={navbar} to='/fire' ><button className='fireBtn'>Fire</button></NavLink>&nbsp;
                    <NavLink id='waterNav' style={navbar} to='/water' ><button className='waterBtn'>Water</button></NavLink>&nbsp;
                    <NavLink id='airNav' style={navbar} to='/air' ><button className='airBtn'>Air</button></NavLink>&nbsp;
                    <NavLink id='earthNav' style={navbar} to='/earth' ><button className='earthBtn'>Earth</button></NavLink>&nbsp; */}