import React, { useState } from 'react';

const Account = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Logging in with:", { email, password });
        // You would typically call an API here using fetch or axios
    };

    return (
        <div className='login-form section-padding'>
            <div className='container'>
                <form onSubmit={handleSubmit}>
                    <h1>Login</h1>
                    <div className='field'>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    </div>
                    <div className='field'>
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    </div>
                    <button className='button btn' type="submit">Log In</button>
                </form>
            </div>
        </div>
    );
};

export default Account;
