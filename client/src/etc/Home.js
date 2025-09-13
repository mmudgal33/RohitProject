import React from 'react'
// import { RohitFormikForm } from '../FormValidation/RohitFormikForm';
import './home.css'

import { NavLink, Outlet, useNavigate } from 'react-router-dom';
// import NavLinkcss from './navbar.css';


export const Home = () => {
    const navigate = useNavigate();
    return (
        <>
            {/* <div className='verticalFlex'> */}
            {/* <div className='buttonsGroup3'>
                    <NavLink className='homeNav' style={NavLinkcss} to='/' ><button className='homeBtn'>Home</button></NavLink>&nbsp;
                    <NavLink className='privateNav' style={NavLinkcss} to='/private' ><button className='privateBtn'>Private</button></NavLink>&nbsp;
                    <NavLink className='loginNav' style={NavLinkcss} to='/login' ><button className='loginBtn'>Login</button></NavLink>&nbsp;

                </div> */}



            <div className='container'>

                <div className='buttonsGroup1'>
                    {/* <button className='privateBtn' type="button" value="submit" > private </button>
                    <button className='personalBtn' type="button" value="submit" > personal </button>
                    <button className='publicBtn' type="button" value="submit" > public </button>
                    <button className='globalBtn' type="button" value="submit" > global </button> */}

                    <button className='privateBtn' onClick={() => navigate('/private')}>Private</button>&nbsp;
                    <button className='personalBtn' onClick={() => navigate('/personal')}>personal</button>&nbsp;
                    <button className='publicBtn' onClick={() => navigate('/public')}>public</button>&nbsp;
                    <button className='globalBtn' onClick={() => navigate('/global')}>Global</button>&nbsp;
                </div>


                <div className='verticalFlex'>

                    <div className='buttonsGroup3'>
                        
                        <button id='homeNav' onClick={() => navigate('/')}>Home</button>&nbsp;
                        <button id='loginNav' onClick={() => navigate('/login')}>Login</button>&nbsp;
                        <button id='signupNav' onClick={() => navigate('/signup')}>Signup</button>&nbsp;
                        <Outlet />
                    </div>
                </div>


                <div className='buttonsGroup2'>
                    <button className='fireBtn' type="button" value="submit" > fire </button>
                    <button className='waterBtn' type="button" value="submit" > water </button>
                    <button className='airBtn' type="button" value="submit" > air </button>
                    <button className='earthBtn' type="button" value="submit" > earth </button>
                </div>
            </div>
            {/* </div> */}

        </>
    )
}


{/* <RohitFormikForm /> */}
                        {/* <nav style={{backgroundColor: 'rgb(255, 170, 0)',}}>
<NavLink id='homeNav' style={NavLinkcss} to='/' ><button className='homeBtn'>Home</button></NavLink>&nbsp;
<NavLink id='privateNav' style={NavLinkcss} to='/private' ><button className='privateBtn'>Private</button></NavLink>&nbsp;
<NavLink id='loginNav' style={NavLinkcss} to='/login' ><button className='loginBtn'>Login</button></NavLink>&nbsp;
</nav> */}
