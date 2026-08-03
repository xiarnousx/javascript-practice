import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { selectUserById } from './userSlice';
import { selectPostsByUser } from '../posts/postsSlice';

export const UserPage = () => {
  const { userId } = useParams();
  const user = useSelector((state) => selectUserById(state, userId));
  // Use useMemo to create a memoized selector for posts by user
  const selectPostsForUser = useMemo(() => selectPostsByUser(userId), [userId]);
  // Use the memoized selector to get posts for the user
  const postsForUser = useSelector(selectPostsForUser);

  if (!user) {
    return (
      <section>
        <h2>User not found!</h2>
      </section>
    );
  }

  const postTitles = postsForUser.map((post) => (
    <li key={post.id}>
      <Link to={`/posts/${post.id}`}>{post.title}</Link>
    </li>
  ));

  return (
    <section>
      <h2>{user.name}</h2>
      <ul>{postTitles}</ul>
    </section>
  );
};

