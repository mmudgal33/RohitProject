import React from 'react'
// import { RohitFormikForm } from '../FormValidation/RohitFormikForm';
import './homee.css'

import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import navbar from './navbar.css';


export const HomeE = () => {
    const navigate = useNavigate();
    return (
        <>
            <header>
                <div class="logo_container">
                    {/* <a href="#"><img class="myntra_home" src="images/myntra_logo.webp" alt="Myntra Home"/></a> */}
                </div>
                <div className='container'>




                    <div className='verticalFlex'>
                    <div className='buttonsGroup1'>
                        <button className='privateBtn' onClick={() => navigate('/private')}>Private</button>&nbsp;
                        <button className='personalBtn' onClick={() => navigate('/personal')}>personal</button>&nbsp;
                        <button className='publicBtn' onClick={() => navigate('/public')}>public</button>&nbsp;
                        <button className='globalBtn' onClick={() => navigate('/global')}>Global</button>&nbsp;
                    </div>

                    <div className='buttonsGroup2'>
                        <button className='fireBtn' type="button" value="submit" > Fire </button>
                        <button className='waterBtn' type="button" value="submit" > Water </button>
                        <button className='airBtn' type="button" value="submit" > Air </button>
                        <button className='earthBtn' type="button" value="submit" > Earth </button>
                    </div>

                    <div className='buttonsGroup3'>

                        <button className='homeNav' onClick={() => navigate('/')}>Home</button>&nbsp;
                        <button className='loginNav' onClick={() => navigate('/login')}>Login</button>&nbsp;
                        <button className='signupNav' onClick={() => navigate('/signup')}>Signup</button>&nbsp;
                        
                    </div>

                </div>

                    <Outlet />
                </div>
            </header>
        </>
    )
}


{/* <RohitFormikForm /> */ }



{/* <button className='privateBtn' type="button" value="submit" > private </button>
                    <button className='personalBtn' type="button" value="submit" > personal </button>
                    <button className='publicBtn' type="button" value="submit" > public </button>
                    <button className='globalBtn' type="button" value="submit" > global </button> */}


{/* <div className='buttonsGroup3'>
                    <NavLink className='homeNav' style={navbar} to='/' ><button className='homeBtn'>Home</button></NavLink>&nbsp;
                    <NavLink className='privateNav' style={navbar} to='/private' ><button className='privateBtn'>Private</button></NavLink>&nbsp;
                    <NavLink className='loginNav' style={navbar} to='/login' ><button className='loginBtn'>Login</button></NavLink>&nbsp;

                </div> */}

{/* <div className='buttonsGroup2'>
                    <button className='fireBtn' type="button" value="submit" > fire </button>
                    <button className='waterBtn' type="button" value="submit" > water </button>
                    <button className='airBtn' type="button" value="submit" > air </button>
                    <button className='earthBtn' type="button" value="submit" > earth </button>
                </div> */}

{/* <div className='buttonsGroup1'>
                    <button className='privateBtn' onClick={() => navigate('/private')}>Private</button>&nbsp;
                    <button className='personalBtn' onClick={() => navigate('/personal')}>personal</button>&nbsp;
                    <button className='publicBtn' onClick={() => navigate('/public')}>public</button>&nbsp;
                    <button className='globalBtn' onClick={() => navigate('/global')}>Global</button>&nbsp;
                </div> */}