import React from 'react'
import home from './home.module.css'
import { login } from '../store/authSlice'
import { useDispatch, useSelector } from 'react-redux'

export const HomePage = () => {
    const { user } = useSelector((state) => { return state.auth });
    const fullName = user === null ? '' : user.First_Name + ' ' + user.Last_Name
    // console.log(`useSelector: `, user, fullName)
    // const handleLoginLogout = () => { console.log(`useSelector: `, user)}
    return (
        <div className={home.homepage}>
            <h1>home page</h1>
            
        </div>
    )
}