import React, { use } from 'react';
import { AuthContext } from '../../Contexts/AuthContext';
import { EmailAuthCredential } from 'firebase/auth/web-extension';
import { Link } from 'react-router';

const Register = () => {
    const { createUser } = use(AuthContext)

    const handleRegister = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        createUser(email, password)
            .then(result => {
                console.log(result)
            })
            .catch(error => {
                console.log(error)
            })
    }

    return (
        <div className='flex flex-col justify-center items-center h-[80vh]'>
            <h1 className='text-[3rem] font-bold mb-8'>Register now!!!</h1>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body">
                    <form onSubmit={handleRegister} className="fieldset">
                        <label className="label">Name</label>
                        <input type="text" className="input" name='name' placeholder="Name" />
                        <label className="label">Email</label>
                        <input type="email" className="input" name='email' placeholder="Email" />
                        <label className="label">Password</label>
                        <input type="password" className="input" name='password' placeholder="Password" />
                        <div><a className="link link-hover">Forgot password?</a></div>
                        <button className="btn btn-neutral mt-4">Register</button>
                    </form>
                    <p><small>Already have an account? <Link className='text-blue-700 underline' to={"/login"}>Login</Link> </small></p>
                </div>
            </div>
        </div>
    );
};

export default Register;