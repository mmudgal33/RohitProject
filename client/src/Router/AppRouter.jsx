//rafc
import React from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'


import { Navbar } from './Navbar';
// import { Home } from './Home';
// import { HomeE } from './HomeE';
import { PageNotFound } from './PageNotFound';

import { LoginPage } from '../Pages/LoginPage';
import { HomePage } from '../Pages/HomePage'

import { PrivatePage } from '../Pages/PrivatePage';
import { PersonalPage } from '../Pages/PersonalPage';
import { PublicPage } from '../Pages/PublicPage';
import { GlobalPage } from '../Pages/GlobalPage';

import { RohitFormikForm } from '../FormValidation/RohitFormikForm';
import { CreatePost } from '../Pages/CreatePost';



export const AppRouter = () => {
    // const navigate = useNavigate();
    return (
        <>


            {/* <Routes>
                <Route path='/' element={<HomeE />} >
                    <Route index element={<LoginPage />} />
                    <Route path='signup' element={<RohitFormikForm />} />
                    <Route path='login' element={<LoginPage />} />

                    <Route path='private' element={<PrivatePage />} />
                    <Route path='personal' element={<PersonalPage />} />
                    <Route path='public' element={<PublicPage />} />
                    <Route path='global' element={<GlobalPage />} />
                </Route>
                <Route path='*' element={<PageNotFound />} />
            </Routes> */}




            <Navbar />
            <Routes>
                <Route path='/' element={<HomePage />} />
                <Route path='/signup' element={<RohitFormikForm />} />
                <Route path='/login' element={<LoginPage />} />
                <Route path='/private' element={<PrivatePage />} />
                <Route path='/personal' element={<PersonalPage />} />
                <Route path='/public' element={<PublicPage />} />
                <Route path='/global' element={<GlobalPage />} />
                <Route path='/createpost' element={<CreatePost />} />

                <Route path='*' element={<PageNotFound />} />

            </Routes>
        </>

    )
}


