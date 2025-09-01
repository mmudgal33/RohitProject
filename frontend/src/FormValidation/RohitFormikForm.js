import React from 'react'
import { useFormik } from 'formik'

import { FormSchema } from './FormSchema'
import { SelectComponent } from './SelectComponent'

import './RohitFormikForm.css';

import img from './images/womaneating2.jpg'
// npm install react-select

import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

import { state, district, tehsil } from './SelectComponent'
import { useNavigate } from 'react-router-dom';

const URL = 'http://localhost:8000'


export function RohitFormikForm() {

    const navigate = useNavigate();

    const formInitialValue = {
        First_Name: '',
        Last_Name: '',
        Gender: '',
        Email: '',
        age: '',
        password: 'Triveni_kaul33',
        cpassword: 'Triveni_kaul33',
        dob: '',
        state: '',
        district: '',
        tehsil: ''

    }

    function getAge(birthDate) {
        const today = new Date();
        const birthDateObj = new Date(birthDate);
        let age = today.getFullYear() - birthDateObj.getFullYear();
        const monthDiff = today.getMonth() - birthDateObj.getMonth();
    
        // Adjust age if the birthday hasn't occurred yet this year
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDateObj.getDate())) {
            age--;
        }
    
        return age;
    }

    const { handleSubmit, handleChange, values, errors, handleBlur, touched } = useFormik({
        initialValues: formInitialValue,
        validationSchema: FormSchema,
        onSubmit: (values, action) => {
            values.state = state;
            values.district = district;
            values.tehsil = tehsil;
            values.age= getAge(values.dob);

            console.log(values);
            console.log(values.First_Name);
            console.log(values.Last_Name);
            console.log(values.Email);
            console.log(values.age);
            console.log(values.password);
            console.log(values.cpassword);
            console.log(values.Gender);
            console.log(values.dob);
            console.log(values.state);
            console.log(values.district);
            console.log(values.tehsil);

            
            axios.post(`${URL}/users`, {
            // axios.post('http://localhost:8000/users', {

                First_Name: values.First_Name,
                Last_Name: values.Last_Name,
                Gender: values.Gender,
                Email: values.Email,
                
                password: values.password,
                cpassword: values.cpassword,
                dob: values.dob,
                age: values.age,
                state: values.state,
                district: values.district,
                tehsil: values.tehsil,

            // }).catch((err)=>(console.log(err)))
            }).then(()=>{ navigate('/'); })

            action.resetForm();
        }

        // onSubmit: async (values, { setSubmitting, resetForm }) => {
        //     values.state = state;
        //     values.district = district;
        //     values.tehsil = tehsil;
        //     try {
        //       const response = await axios.post('http://localhost:8000/ruses', values);
        //       // Handle successful response
        //       console.log(response.data);
        //       resetForm();
        //     } catch (error) {
        //       // Handle error
        //       console.error('Submission failed:', error);
        //     } finally {
        //       setSubmitting(false);
        //     }
        //   }
    });


    return (
        <>
            {/* <h1 style={{ color: 'blue' }}>Rohit Project</h1> */}
            {/* <div className='loginContainer'> */}
                <div className='wrapper'>
                    <div className='form_LeftSide'>
                        <img src={img} alt="" className='leftImg' />
                    </div>
                    <div className='form_RightSide'>
                        <h2>Create new user</h2>
                        <form className='loginForm' onSubmit={handleSubmit}>

                            <label htmlFor="First_Name">First Name: &nbsp; </label>
                            <input type="text" required id='First_Name' name='First_Name' value={values.First_Name} onChange={handleChange} onBlur={handleBlur} />

                            <br />
                            {/* <br /><span style={{ color: 'red' }}> {errors.First_Name} </span><br /> */}
                            {errors.First_Name && touched.First_Name ? (<span style={{ color: 'red' }}> {errors.First_Name} </span>) : null}
                            <br />

                            <label htmlFor="Last_Name">Last Name: &nbsp; </label>
                            <input type="text" required id='Last_Name' name='Last_Name' value={values.Last_Name} onChange={handleChange} onBlur={handleBlur} />
                            <br />
                            {errors.Last_Name && touched.Last_Name ? (<span style={{ color: 'red' }}> {errors.Last_Name} </span>) : null}
                            <br />
                            {/* <br /><span style={{ color: 'red' }}> {errors.First_Name} </span><br /> */}

                            <div >
                                <label htmlFor="Gender">Gender :</label>&nbsp;
                                <label htmlFor="male">Male  </label>
                                <input type="radio" id='male' value='male' name='Gender' onChange={handleChange} /> &nbsp;&nbsp;
                                <label htmlFor="female">Female  </label>
                                <input type="radio" id='female' value='female' name='Gender' onChange={handleChange} /> &nbsp;&nbsp;
                                <label htmlFor="other">Other  </label>
                                <input type="radio" id='other' value='other' name='Gender' onChange={handleChange} />

                            </div>


                            <br />
                            {errors.Gender && touched.Gender ? (<span style={{ color: 'red' }}> {errors.Gender} </span>) : null}
                            <br />

                            <label htmlFor="Email">Enter Email: &nbsp; </label>
                            <input type="text" required id='Email' name='Email' value={values.Email} onChange={handleChange} onBlur={handleBlur} />
                            <br />
                            {/* <br /><span style={{ color: 'red' }}> {errors.Email} </span><br /> */}
                            {errors.Email && touched.Email ? (<span style={{ color: 'red' }}> {errors.Email} </span>) : null}
                            <br />

                            <label htmlFor="password">Enter password: &nbsp; </label>
                            <input type="password" required id='password' name='password' value={values.password} onChange={handleChange} onBlur={handleBlur} />
                            <br />
                            {errors.password && touched.password ? (<span style={{ color: 'red' }}> {errors.password} </span>) : null}
                            <br />

                            <label htmlFor="cpassword">Confirm password: &nbsp; </label>
                            <input type="password" required id='cpassword' name='cpassword' value={values.cpassword} onChange={handleChange} onBlur={handleBlur} />
                            <br />
                            {errors.cpassword && touched.cpassword ? (<span style={{ color: 'red' }}> {errors.cpassword} </span>) : null}
                            <br />

                            <label htmlFor='dob'>Date of Birth</label>
                            <input type="date" required name='dob' id='dob' value={values.dob} onChange={handleChange} onBlur={handleBlur} />
                            <br />

                            <label htmlFor="age">Enter Age: &nbsp; </label>
                            <input type="text" id='age' name='age' value={values.dob ? getAge(values.dob) : 'enter date of birth for it'} required onChange={handleChange} readOnly="readonly" disabled="disabled" onBlur={handleBlur} /> 

                            <br />
                            {/* <br />
                            {errors.age && touched.age ? (<span style={{ color: 'red' }}> {errors.age} </span>) : null}{errors.age && touched.age ? (<span style={{ color: 'red' }}> {errors.age} </span>) : null}
                            <br /> */}

                            <div>
                                <SelectComponent />
                            </div>

                            <button className='submitBtn' type="submit" value="submit" > submit </button>
                        </form>
                    </div>
                </div>
            {/* </div> */}
        </>
    )
}

// rfce
// npm i formik

























//  <div className='inputWrapper'>

//                                 <label for="State">State:</label>
//                                 <select name="State" className='input' onChange={handleChange} value={values.state}>
//                                     <option>Please choose </option>
//                                     {State.map((option, index) => {
//                                         return (
//                                             <option key={index} value={values.state}>
//                                                 {option}
//                                             </option>
//                                         );
//                                     })}
//                                 </select><br />



//                             </div>

//                             <div>
//                                 <label for="District">District:</label>
//                                 <select name="District" className='input' onChange={handleChange} >
//                                     <option>Please choose </option>
//                                     {District.map((option, index) => {
//                                         return (
//                                             <option key={index} value={values.district}>
//                                                 {option}
//                                             </option>
//                                         );
//                                     })}
//                                 </select><br />


//                             </div>

//                             <div>
//                                 <label for="Tehsil">Tehsil:</label>
//                                 <select name="Tehsil" className='input' onChange={handleChange} value={values.tehsil}>
//                                     <option>Please choose </option>
//                                     {Tehsil.map((option, index) => {
//                                         return (
//                                             <option key={index} value={values.tehsil}>
//                                                 {option}
//                                             </option>
//                                         );
//                                     })}
//                                 </select><br />
//                             </div>



//  <script>src="Select2Script.js"</script>

//                 <input class="prompt1" type="text" placeholder="Search State..." />
//                 <button type="button" onclick="state_btn_handler()" class="btn btn-primary">State</button>

//                 <br />

//                 <input class="prompt2" type="text" placeholder="Search District..." />
//                 <button onclick="district_btn_handler()" class="btn btn-primary">District</button>

//                 <br />

//                 <input class="prompt3" type="text" placeholder="Search Tehsil..." />
//                 <button onclick="tehsil_btn_handler()" class="btn btn-primary">Tehsil</button>

//                 <br />

//                 <input class="prompt4" type="text" placeholder="Search village..." />
//     <a onclick="village_btn_handler()" class="btn btn-primary">Village</a>
//     <br />
