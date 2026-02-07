import { use, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { afterSelector, beforeSelector, loadHome, postsSelector } from "./homeSlice";
import PostLayout from "../../components/PostLayout/PostLayout";

const Home = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(loadHome());
    },[])

    const posts = useSelector(postsSelector);
    const before = useSelector(beforeSelector);
    const after = useSelector(afterSelector);

    const clickHandler = () => {
        console.log("clicking")
        console.log(posts);
        console.log(`before ${before}`);
        console.log(`after ${after}`);
    }
    return (
        <>
            <h1>This is Home Layout</h1>
            <p>This is paragraph in Home Layout</p>
            <button onClick={clickHandler}>clickMe</button>
            {
                posts.map(post => {
                    return <PostLayout 
                        subreddit = {post.data.subreddit_name_prefixed}
                        author = {post.data.author}
                        title = {post.data.title}

                    ></PostLayout>
                })
            }
            <PostLayout></PostLayout>
        </>
        
    )
}

export default Home;