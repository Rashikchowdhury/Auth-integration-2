import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext';
import { Navigate } from 'react-router';

const PrivetRoutes = ({children}) => {

    const { user } = use(AuthContext)

    if (!user) {
        return <Navigate to={"/login"}></Navigate>
    }

    return children;

};

export default PrivetRoutes;