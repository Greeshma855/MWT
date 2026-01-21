import {useState, useEffect} from "react";
function PostCard({Username, image}){

    const [likes,setLikes] = useState(0);


    useEffect(()=> {
        console.log("Like Count :", likes)
    },[likes]);

    function handleLike(){
        setLikes((prevLikes)=> prevLikes+1);
    }

    function handleDislike(){
        setLikes((prevLikes) => prevLikes-1);
    }

    return(
        <div className="card">
            <h3>{Username}</h3>
            <img src={image} alt="post" className="post-image"/>
            <div className="actions">
                <button onClick={handleLike}>
                    ❤️ Like
                </button>

                <button onClick={handleDislike} >
                    🤍 Dislike
                </button>
            </div>

            <p>{likes} likes</p>
            {/* conditional rendering */}
            {likes >= 10 && <h2> Great, Your post is performing well!!</h2>}
            {likes <= -10 && <h2> ☹️Oh no!!, what kind of post is this??</h2>}
        </div>
    )

}

export default PostCard;