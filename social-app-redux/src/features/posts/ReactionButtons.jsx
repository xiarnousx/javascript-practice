import { useState } from 'react';
import { useAddReactionMutation } from '../../api/apiSlice';

export const ReactionButtons = ({ post }) => {
  const [addReaction] = useAddReactionMutation();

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
        onClick={() => {
          addReaction({ postId: post.id, reaction: name });
        }}>
        {emoji} {post.reactions[name] || 0}
      </button>
    );
  });

  return <div>{reactionButtons}</div>;
};