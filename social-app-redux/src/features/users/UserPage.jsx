import { useMemo } from 'react';
import { createSelector } from '@reduxjs/toolkit';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectPostsByUser } from '../posts/postsSlice';
import { useGetPostsQuery } from '../../api/apiSlice';
import { selectUserById } from './userSlice';

export const UserPage = () => {
    const { userId } = useParams();

    const user = useSelector((state) => selectUserById(state, userId));

    // Using useMemo to create a memoized selector for posts by user
    const selectPostsForUser = useMemo(() => {
      return createSelector(
        (res) => res.data,
        (res, userId) => userId,
        (data, userId) => data?.filter(post => post.user == userId) || []
      );
    }, [userId]);

    // returning the posts for the specific user using the selectPostsForUser selector
    const { postsForUser } = useGetPostsQuery(undefined, {
      selectFromResult: (result) => ({
        ...result,
        postsForUser: selectPostsForUser(result, userId),
      }),
    });
    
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

