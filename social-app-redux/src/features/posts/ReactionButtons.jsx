import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { reactionAdded } from './postsSlice';

export const ReactionButtons = ({ post }) => {
  const dispatch = useDispatch();

  const reactionEmoji = {
    thumbsUp: '👍',
    hooray: '🎉',
    heart: '❤️',
    rocket: '🚀',
    eyes: '👀',
  };

  const reactionButtons = Object.entries(reactionEmoji).map(([name, emoji]) => {
    return (
      <button
        key={name}
        type="button"
        className="reaction-button muted-button"
        onClick={() => dispatch(reactionAdded({ postId: post.id, reaction: name }))}>
        {emoji} {post.reactions[name] || 0}
      </button>
    );
  });

  return <div>{reactionButtons}</div>;
};