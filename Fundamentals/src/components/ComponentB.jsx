import ComponentC from './ComponentC';

function ComponentB({username}){
    
    return(
        <div className='box'>
            <h1>This is Component B</h1>
            <h1>Hello {username}</h1>
            <ComponentC username={username} />
        </div>
    )
}
export default ComponentB;