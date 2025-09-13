import React from 'react'
import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom';

import navlinkcss from './navbar.module.css'

import { login, logout } from '../store/authSlice'
import { useDispatch, useSelector } from 'react-redux'






export const Navbar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { user } = useSelector((state) => { return state.auth });
  // const fullName = user === null ? '' : user.First_Name + ' ' + user.Last_Name

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  // let [name, setName] = useState('');

  const handleLogin = () => {
    // setIsLoggedIn(user === null ? false : true);
    // setName(isLoggedIn === true ? fullName : '');
    
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <>
      <div className={navlinkcss.container}>
      {/* <nav className={{ backgroundColor: 'rgb(255, 170, 0)' }}> */}
      <nav>

        <div>
          <NavLink className={navlinkcss} to='/' >Home</NavLink>&nbsp;
          {/* <NavLink className='navlink' to='/signup' >Signup</NavLink>&nbsp; */}
          {/* <h2 color='brown'>{fullName}</h2> */}
          <NavLink className={navlinkcss} to='/login' >
            {user ? <button className={navlinkcss.loginNav} onClick={handleLogin}>Logout</button> :
              <button className={navlinkcss.loginNav} onClick={handleLogout}>Login</button>}
              {/* {isLoggedIn === true ? 'Logout' : 'Login'} */}
              

            
              

            
          </NavLink>&nbsp;

        </div>

        {/* <div className={{borderColor: 'red'}}> */}
        <div>

          <NavLink className={navlinkcss} to='/private' >Private</NavLink>&nbsp;
          <NavLink className={navlinkcss} to='/personal' >Personal</NavLink>&nbsp;
          <NavLink className={navlinkcss} to='/public' >Public</NavLink>&nbsp;
          <NavLink className={navlinkcss} to='/global' >Global</NavLink>&nbsp;

        </div>

        <div>
          <NavLink className={navlinkcss} to='/private' >Fire</NavLink>&nbsp;
          <NavLink className={navlinkcss} to='/personal' >Water</NavLink>&nbsp;
          <NavLink className={navlinkcss} to='/public' >Air</NavLink>&nbsp;
          <NavLink className={navlinkcss} to='/global' >Earth</NavLink>&nbsp;

        </div>







      </nav>
      </div>

    </>
  )
}


{/* <NavLink className={navbar} to='/' ><button className={navbar.homeNav}>Home</button></NavLink>&nbsp;
        <NavLink className={navbar} to='/signup' ><button className={navbar.signupNav}>Signup</button></NavLink>&nbsp;
        <NavLink className={navbar} to='/login' ><button className={navbar.loginNav}>Login</button></NavLink>&nbsp;

        <NavLink className={navbar} to='/private' ><button className={navbar.privateBtn}>Private</button></NavLink>&nbsp;
        <NavLink className={navbar} to='/personal' ><button className={navbar.personalBtn}>Personal</button></NavLink>&nbsp;
        <NavLink className={navbar} to='/public' ><button className={navbar.publicBtn}>Public</button></NavLink>&nbsp;
        <NavLink className={navbar} to='/global' ><button className={navbar.globalBtn}>Global</button></NavLink>&nbsp; */}

{/* <NavLink id='fireNav' className={navbar} to='/fire' ><button className='fireBtn'>Fire</button></NavLink>&nbsp;
                    <NavLink id='waterNav' className={navbar} to='/water' ><button className='waterBtn'>Water</button></NavLink>&nbsp;
                    <NavLink id='airNav' className={navbar} to='/air' ><button className='airBtn'>Air</button></NavLink>&nbsp;
                    <NavLink id='earthNav' className={navbar} to='/earth' ><button className='earthBtn'>Earth</button></NavLink>&nbsp; */}