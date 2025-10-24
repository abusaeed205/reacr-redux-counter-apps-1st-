import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Share/Navbar/Navbar';

const Layout = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
        </div>
    );
};

export default Layout;