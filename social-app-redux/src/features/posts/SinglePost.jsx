import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { PostAuthor } from "./PostAuthor";
import { TimeAgo } from "./TimeAgo";
import { ReactionButtons } from "./ReactionButtons";
import { Spinner } from "../../components/Spinner";
import { useGetPostQuery } from "../../api/apiSlice";

export const SinglePost = () => {
    const { postId } = useParams();
    
    const { data: post, isLoading, isError } = useGetPostQuery(postId);

    if (isLoading) {
        return <Spinner text="Loading post..." />;
    }

    if (isError || !post) {
        return (
            <section>
                <h2>Post not found!</h2>
            </section>
        );
    }

    return (
        <section>
            <article className="post">
                <h2>{post.title}</h2>
                <p className="post-content">{post.content}</p>
                <p><PostAuthor userId={post.user} /> <TimeAgo timestamp={post.date} /></p>
                <ReactionButtons post={post} />
                <br />
                <Link to={`/editPost/${post.id}`} className="button">Edit Post</Link>
            </article>
        </section>
    );
};
