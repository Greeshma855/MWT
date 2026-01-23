import React from 'react';
import { useState } from 'react';
import UserContext from './UserContext';
import UseContextC from './UseContextC';

function UseContextB(){
    const [username, setUser] = useState("Hermoine Granger");
    
    return(
        <div className='box'>
            <UserContext.Provider value={{ username, setUser }}>
                <h1>This is Component UseContextB</h1>
                <h1>Hello {username}</h1>
                <UseContextC />
            </UserContext.Provider>
        </div>
    )
}
export default UseContextB;