import React from 'react';
import { useState } from 'react';
import UserContext from './UserContext';



function UseContextC(){
    const [username, setUser] = useState("Hermoine Granger");
    
    return(
        <div className='box'>
            <UserContext.Provider value={{ username, setUser }}>
                <h1>This is Component UseContextC</h1>
                <h1>Hey {username}</h1>
                {/* <UseContextC /> */}
            </UserContext.Provider>
        </div>
    )
}
export default UseContextC;