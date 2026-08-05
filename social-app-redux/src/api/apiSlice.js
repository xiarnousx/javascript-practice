import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { addNewPost } from '../features/posts/postsSlice';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/fakeApi' }),
  tagTypes: ['Post', 'User', 'Notification'],
  endpoints: (builder) => ({
    getPosts: builder.query({
        query: () => '/posts',
        providesTags: (result = [], error, arg) => [
            'Post', ...result.map(({ id }) => ({ type: 'Post', id })),
        ]
    }),
    getPost: builder.query({
        query: (postId) => `/posts/${postId}`,
        providesTags: (result, error, arg) => [{ type: 'Post', id: arg }],
    }),
    addNewPost: builder.mutation({
        query: (initialPost) => ({
                url: '/posts',
                method: 'POST',
                body: initialPost,
            }),
            invalidatesTags: ['Post'],
        }),
    editPost: builder.mutation({
        query: (post) => ({
                url: `/posts/${post.id}`,
                method: 'PATCH',
                body: post,
            }),
        }),
    addReaction: builder.mutation({
        query: ({ postId, reaction }) => ({
            url: `/posts/${postId}/reactions`,
            method: 'POST',
            body: { reaction },
        }),
        async onQueryStarted({ postId, reaction }, { dispatch, queryFulfilled }) {
            const patchResult = dispatch(
                apiSlice.util.updateQueryData('getPosts', undefined, (draft) => {
                    const post = draft.find((post) => post.id === postId);
                    if (post) {
                        if (!post.reactions) {
                            post.reactions = {};
                        }
                        post.reactions[reaction] = (post.reactions[reaction] || 0) + 1;
                    }
                })
            );
            const patchResultPost = dispatch(
                apiSlice.util.updateQueryData('getPost', postId, (draft) => {
                    if (!draft.reactions) {
                        draft.reactions = {};
                    }
                    draft.reactions[reaction] = (draft.reactions[reaction] || 0) + 1;
                })
            );
            try {
                await queryFulfilled;
            } catch {
                patchResult.undo();
                patchResultPost.undo();
            }
        },
        invalidatesTags: (result, error, { postId }) => [{ type: 'Post', id: postId }],
    }),
  }),
});

export const { 
    useGetPostsQuery, 
    useGetPostQuery, 
    useGetUsersQuery, 
    useAddNewPostMutation, 
    useEditPostMutation, 
    useAddReactionMutation 
} = apiSlice;