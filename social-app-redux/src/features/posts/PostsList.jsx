import { useEffect, memo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectAllPosts, postStatus, postError, fetchPosts, selectPostIds, selectPostById } from './postsSlice';
import { Link } from 'react-router-dom';
import { PostAuthor } from './PostAuthor';
import { TimeAgo } from './TimeAgo';
import { ReactionButtons } from './ReactionButtons';
import { Spinner } from '../../components/Spinner';

const PostExcerpt = memo(({ postId }) => {
  const post = useSelector((state) => selectPostById(state, postId));
  return (
    <article className="post-excerpt" key={post.id}>
      <h3>{post.title}</h3>
      <p className="post-content">{post.content.substring(0, 100)}</p>
      <PostAuthor userId={post.user} />
      <TimeAgo timestamp={post.date} />
      <ReactionButtons post={post} />
      <Link to={`/posts/${post.id}`} className="button muted-button">View Post</Link>
    </article>
  );
});

export const PostsList = () => {
  const posts = useSelector(selectAllPosts);
  const orderedPostIds = useSelector(selectPostIds);
  const status = useSelector(postStatus);
  const error = useSelector(postError);
  const dispatch = useDispatch();

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchPosts());
    }
  }, [status, dispatch]);

  const renderedPosts = orderedPostIds.map((postId) => (
      <PostExcerpt key={postId} postId={postId} />
  ));

  return (
    <section className="posts-list">
      <h2>Posts</h2>
      {status === 'loading' && <Spinner text='loading...' />}
      {status === 'succeeded' && renderedPosts}
      {status === 'error' && <div>{error}</div>}
    </section>
  );
};