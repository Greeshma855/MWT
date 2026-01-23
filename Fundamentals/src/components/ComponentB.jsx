import React from 'react';
import ComponentC from './ComponentC'
function ComponentB({username}){
    return(
        <div className='box'>
            <h1>This is Component B</h1>
            <h2>Hello {username}</h2>
            <ComponentC username={username}/>
        </div>
    )
}
export default ComponentB;