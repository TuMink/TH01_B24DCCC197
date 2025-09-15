import { useState } from "react";

const PostDisplay = ({text}) => {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  return (
    <div >
      <p>{text}</p>
      <button onClick={() => setLikes(likes + 1)}> Có {likes}</button>
      <button onClick={() => setDislikes(dislikes + 1)}>
        Không {dislikes}
      </button>
    </div>
  );
}
export default PostDisplay;
