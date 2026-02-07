import { useEffect } from "react";
import { useParams } from "react-router";

const Post = () => {
    let { id } = useParams();

    useEffect(() => {
        console.log(id);
    },[id])

    return (
        <>
            <h1>This is PostPage Layout</h1>
            <p>This is paragraph in PostPage Layout</p>
        </>
    )
}

export default Post;