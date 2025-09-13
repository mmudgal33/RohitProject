import React from 'react'
import privatepage from './private.module.css'
import { login } from '../store/authSlice'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import ArielleScarcella from '../FormValidation/images/Arielle Scarcella.jpg';

export const PrivatePage = () => {
    const navigate = useNavigate()
    const userInfo = {
        "_id": "68aa31bb8a9b0ac4316fff16",
        "First_Name": "mohit",
        "Last_Name": "mudgal",
        "Gender": "male",
        "Email": "mmudgal33@gmail.com",
        "age": 27,
        "password": "Triveni_kaul33",
        "cpassword": "Triveni_kaul33",
        "dob": "2009-03-17T00:00:00.000Z",
        "state": "Uttar Pradesh",
        "district": "Paschim Medinipur",
        "tehsil": "Fatehpur",
        "__v": 0
    }
    const createPost = () => {
        navigate("/createpost")

    }
    const { user } = useSelector((state) => { return state.auth });
    const fullName = user === null ? '' : user.First_Name + ' ' + user.Last_Name
    // console.log(`useSelector: `, user, fullName)
    // const handleLoginLogout = () => { console.log(`useSelector: `, user)}
    return (
        <div className={privatepage.outerdiv}>
        <div className={privatepage.privatepage}>
            <div className={privatepage.imagecontainer}>
            <p>
            <img className={privatepage.image} src={ArielleScarcella} width="100px" title="ArielleScarcella" alt="image not found" /><br />
            </p>
            <div className={privatepage.username}><h2>{userInfo.First_Name}</h2></div>
            </div>
            <div className={privatepage.buttoncontainer}>
                <button className={privatepage.createpost} onClick={()=>createPost()}>create post</button>
            </div>

            
        </div>
        <div className={privatepage.privateposts}>
            <h1>your posts are here</h1>
        </div>
        </div>
    )
}





