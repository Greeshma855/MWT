import React, { useState } from 'react'; // Added useState import
import UseContextB from './UseContextB';
import UserContext from './UserContext';

function UseContextA() {
    // Initialize state to pass through the Provider
    const [username, setUser] = useState("Hermoine Granger");

    return (
        <div className='box'>
            {/* Provide both the value and the setter function */}
            <UserContext.Provider value={{ username, setUser }}>
                <h1>This is Component UseContextA</h1>
                <h1>Hey {username}</h1>
                <UseContextB />
            </UserContext.Provider>
        </div>
    );
}

export default UseContextA;
