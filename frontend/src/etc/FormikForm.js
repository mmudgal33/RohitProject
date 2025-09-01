import React, { useEffect } from 'react'
import { Formik, useFormik } from 'formik'

import { FormSchema } from './FormSchema'
import { SelectComponent } from './SelectComponent'

// npm install react-select

import { state, district, tehsil } from './SelectComponent'



export function V70FormikForm() {
    const formInitialValue = {
        First_Name: '',
        Last_Name: '',
        Gender: '',
        Email: '',
        age: '',
        password: 'Triveni_kaul33',
        cpassword: 'Triveni_kaul33',
        dob:'',
        state,
        district,
        tehsil

    }

    const { handleSubmit, handleChange, values, errors, handleBlur, touched } = useFormik({
        initialValues: formInitialValue,
        validationSchema: FormSchema,
        onSubmit: (values, action) => {
            console.log(values);
            console.log(values.First_Name);
            console.log(values.Last_Name);
            console.log(values.Email);
            console.log(values.age);
            console.log(values.password);
            console.log(values.cpassword);
            console.log(values.Gender);
            console.log(values.dob);
            action.resetForm();
            console.log(state.value);
            console.log(district.value);
            console.log(tehsil.value);

        }


    });








    return (
        <div>
            <h1>Formik Demo</h1>
            <form onSubmit={handleSubmit}>
                <table border="1">
                    <tr>
                        <td><label htmlFor="First_Name">First Name: &nbsp; </label></td>
                        <td><input type="text" required id='First_Name' name='First_Name' value={values.First_Name} onChange={handleChange} onBlur={handleBlur} /></td>
                    </tr>
                    <br />
                    {/* <br /><span style={{ color: 'red' }}> {errors.First_Name} </span><br /> */}
                    <tr>{errors.First_Name && touched.First_Name ? (<span style={{ color: 'red' }}> {errors.First_Name} </span>) : null}</tr>
                    <br />
                    <tr>
                        <td><label htmlFor="Last_Name">Last Name: &nbsp; </label></td>
                        <td><input type="text" required id='Last_Name' name='Last_Name' value={values.Last_Name} onChange={handleChange} onBlur={handleBlur} /></td>
                    </tr>
                    <br />
                    {/* <br /><span style={{ color: 'red' }}> {errors.First_Name} </span><br /> */}
                    <tr>{errors.Last_Name && touched.Last_Name ? (<span style={{ color: 'red' }}> {errors.Last_Name} </span>) : null}</tr>
                    <br />


                    <tr>
                        <td><label htmlFor="Gender">Gender :</label></td>
                        <td>
                            <label htmlFor="male">Male &nbsp; </label>
                            <input type="radio" id='male' value='male' name='Gender' onChange={handleChange} /> &nbsp;<br />
                            <label htmlFor="female">Female &nbsp; </label>
                            <input type="radio" id='female' value='female' name='Gender' onChange={handleChange} /> &nbsp;<br />
                            <label htmlFor="other">Other &nbsp; </label>
                            <input type="radio" id='other' value='other' name='Gender' onChange={handleChange} />
                        </td>
                    </tr>

                    <br />
                    <tr>{errors.Gender && touched.Gender ? (<span style={{ color: 'red' }}> {errors.Gender} </span>) : null}</tr>
                    <br />


                    <tr>
                        <td><label htmlFor="Email">Enter Email: &nbsp; </label></td>
                        <td><input type="text" required id='Email' name='Email' value={values.Email} onChange={handleChange} onBlur={handleBlur} /></td>
                    </tr>
                    <br />
                    {/* <br /><span style={{ color: 'red' }}> {errors.Email} </span><br /> */}
                    <tr>{errors.Email && touched.Email ? (<span style={{ color: 'red' }}> {errors.Email} </span>) : null}</tr>
                    <br />

                    <tr>
                        <td><label htmlFor="age">Enter Age: &nbsp; </label></td>
                        <td><input type="text" required id='age' name='age' value={values.age} onChange={handleChange} onBlur={handleBlur} /></td>
                    </tr>
                    <br />
                    <tr>{errors.age && touched.age ? (<span style={{ color: 'red' }}> {errors.age} </span>) : null}</tr>{errors.age && touched.age ? (<span style={{ color: 'red' }}> {errors.age} </span>) : null}
                    <br />

                    <tr>
                        <td><label htmlFor="password">Enter password: &nbsp; </label></td>
                        <td><input type="password" required id='password' name='password' value={values.password} onChange={handleChange} onBlur={handleBlur} /></td>
                    </tr>
                    <br />
                    <tr>{errors.password && touched.password ? (<span style={{ color: 'red' }}> {errors.password} </span>) : null}</tr>
                    <br />

                    <tr>
                        <td><label htmlFor="cpassword">Confirm password: &nbsp; </label></td>
                        <td><input type="password" required id='cpassword' name='cpassword' value={values.cpassword} onChange={handleChange} onBlur={handleBlur} /></td>
                    </tr>
                    <br />
                    <tr>{errors.cpassword && touched.cpassword ? (<span style={{ color: 'red' }}> {errors.cpassword} </span>) : null}</tr>
                    <br />

                    <tr>
                        <td><label htmlFor='dob'>Date of Birth</label></td>
                        <td><input type="date" required name='dob' id='dob' value={values.dob} onChange={handleChange} onBlur={handleBlur} /></td>
                    </tr>

                    <br />

                    {/* <script>src="Select2Script.js"</script>

                <input class="prompt1" type="text" placeholder="Search State..." />
                <button type="button" onclick="state_btn_handler()" class="btn btn-primary">State</button>

                <br />

                <input class="prompt2" type="text" placeholder="Search District..." />
                <button onclick="district_btn_handler()" class="btn btn-primary">District</button>

                <br />

                <input class="prompt3" type="text" placeholder="Search Tehsil..." />
                <button onclick="tehsil_btn_handler()" class="btn btn-primary">Tehsil</button> */}

                    <br />

                    {/* <input class="prompt4" type="text" placeholder="Search village..." />
                <a onclick="village_btn_handler()" class="btn btn-primary">Village</a>
                <br /> */}

                    <tr>
                        <SelectComponent />
                    </tr>






                    <tr><input type="submit" value="submit" /></tr>
                </table>

            </form>


        </div>
    )
}

// rfce
// npm i formik
