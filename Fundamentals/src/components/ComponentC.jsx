import React, { useContext } from 'react';


function ComponentC({username}) {
    
    return(
        <div className='box'>
            <h1>This is Component C</h1>
            <h1>Welcome {username}</h1>
        </div>
    )
}
export default ComponentC;