import React, {useState, useEffect} from 'react';
function UserStatusTracker({username}){
    // const username = "Albus Dumbledore";
    const [isOnline, setIsOnline] = useState(false);
    const [loginTime, setLoginTime] = useState(null);
    useEffect(()=>{
        if(isOnline)
        {
            setLoginTime(new Date().toLocaleTimeString());
        }
        console.log(`User is now ${isOnline ? 'online' : 'offline'}`)
    },[isOnline]);

    return(
        <div>
            <p>User: {username}</p>
            <p>Status: {isOnline ? '🟢Online' : '🔴 Offline'}</p>

            {/* Conditional rendering */}
            {isOnline && (<p>Login Time: {loginTime}</p>)}
            <button onClick={()=> setIsOnline(true)} disabled={isOnline}>Login</button>
            <button onClick={()=> setIsOnline(false)} disabled={!isOnline}>Logout</button>
        </div>
    )
}
export default UserStatusTracker;