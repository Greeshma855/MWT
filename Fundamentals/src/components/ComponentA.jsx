import React from 'react';
import ComponentB from './ComponentB'
function ComponentA({username}){
    return(
        <div className='box'>
            <h1> This is Component A</h1>
            <h1> Hey {username} </h1>
            <ComponentB username={username}/>
        </div>
    )
}
export default ComponentA;