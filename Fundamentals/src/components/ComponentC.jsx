import React from 'react';
function ComponentC({username})
{
    return(
        <div className='box'>
            <h2> This is Component C</h2>
            <h2> Welcome {username} </h2>
        </div>
    )
}
export default ComponentC;