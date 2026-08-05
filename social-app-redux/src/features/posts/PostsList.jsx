import { useEffect, memo, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PostAuthor } from './PostAuthor';
import { TimeAgo } from './TimeAgo';
import { ReactionButtons } from './ReactionButtons';
import { Spinner } from '../../components/Spinner';
import { useGetPostsQuery } from '../../api/apiSlice';
import classNames from 'classnames';

const PostExcerpt = memo(({ post }) => {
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
  const { data: posts = [], isLoading, isSuccess, isError, isFetching, error } = useGetPostsQuery();

  const sortedPosts = useMemo(() => {
    return posts.slice().sort((a, b) => b.date.localeCompare(a.date));
  }, [posts]);

  const renderedPosts = sortedPosts.map((post) => {
    return <PostExcerpt key={post.id} post={post} />
  });

  const containerClassname = classNames('posts-container', {
    disabled: isFetching,
  });

  return (
    <section className="posts-list">
      <h2>Posts</h2>
      {isLoading && <Spinner text='loading...' />}
      {isSuccess && <div className={containerClassname}>{renderedPosts}</div>}
      {isError && <div>{error}</div>}
    </section>
  );
};