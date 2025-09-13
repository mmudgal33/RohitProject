import React from 'react'
import { useState } from 'react'
import classes from './loginpage.module.css'
import {useDispatch} from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';
import img from '../FormValidation/images/Arielle Scarcella.jpg';
import { login } from '../store/authSlice'

const URL = 'http://localhost:8000'

export const LoginPage = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()

    console.log(email, password)

    


    try {
      const response = await axios.post(`${URL}/login`, { Email: email, password: password });
      

      // login data sent to redux
      console.log(`login page: `, response.data)
      

      dispatch(login(response.data)) // {userInfo, token}
      navigate("/private")

    } catch (error) {
      console.error('Error logging in:', error);
      setError(true);
      setTimeout(() => {
        setError(false)
      }, 3000)
    }
    

  }



  return (
    // <div className='loginpage'>


    // <div className='loginRightSide'>
    //   <h2 className='title'>Login</h2>
    //   <form onSubmit={handleLogin} className='loginForm'>
    //     <input type="email" placeholder='Type email' onChange={(e) => setEmail(e.target.value)} />
    //     <input type="password" placeholder='Type password' onChange={(e) => setPassword(e.target.value)} />
    //     <button className='submitBtn'>Login</button>
    //     <nav><p>Don't have an account? <Link style={{ color: 'red' }} to="/signup">Sign up</Link></p></nav>
    //     {/* <button type='button' className={classes.signupBtn} onClick={signUpHandle}>Signup</button> */}
    //   </form>
    //   {
    //     error && <div className='errorMessage'>
    //       Wrong credentials! Try different ones
    //     </div>
    //   }
    // </div>

    // </div>

    <div className={classes.loginContainer}>
    <div className={classes.loginWrapper}>
      <div className={classes.loginLeftSide}>
        <img src={img} className={classes.leftImg}/>
      </div>
      <div className={classes.loginRightSide}>
        <h2 className={classes.title}>Login</h2>
        <form onSubmit={handleLogin} className={classes.loginForm}>
          <input type="email" placeholder='Type email' onChange={(e) => setEmail(e.target.value)}/>
          <input type="password" placeholder='Type password' onChange={(e) => setPassword(e.target.value)}/>
          <button className={classes.submitBtn}>Login</button>
          <nav><p>Don't have an account? <Link style={{color: 'red'}} to="/signup">Sign up</Link></p></nav>
          {/* <button type='button' className={classes.signupBtn} onClick={signUpHandle}>Signup</button> */}
        </form>
        {
          error && <div className={classes.errorMessage}>
               Wrong credentials! Try different ones
          </div>
        }
      </div>
    </div>
  </div>
  )
}














// import React from 'react'
// import './loginpage.css'

// export const LoginPage = () => {
//     return (
//         <div className='loginpage'>
//             <h1>login</h1>

//         </div>
//     )
// }


// axios.post(`${URL}/login`, {
    //   // axios.post('http://localhost:8000/login', {

    //   // body: JSON.stringify({email, password})
    //   Email: email,
    //   password: password

    //   // }).catch((err)=>(console.log(err)))
    // })
    //   .then(
    //     () => navigate('/'),
    //     response => console.log(response.data))
    //   .catch(
    //     setError(true),
    //     setTimeout(() => {
    //       setError(false)
    //     }, 3000))


    // try {
    //   const res = await fetch(`http://localhost:8000/login`, {
    //     headers: {
    //       'Content-Type': 'application/json'
    //     },
    //     method: "POST",
    //     body: JSON.stringify({email, password})
    //   })

    //   const data = await res.json()
    //   console.log(data)
    //   // dispatch(login(data)) // {userInfo, token}
    //   navigate("/")

    // } catch (error) {
    //   setError(true)
    //   setTimeout(() => {
    //     setError(false)
    //   }, 3000)
    // }