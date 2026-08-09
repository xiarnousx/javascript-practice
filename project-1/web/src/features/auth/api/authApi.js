import { api } from '../../../app/api';

export const authApi = api.injectEndpoints({
    endpoints: (builder) =>({
        login: builder.mutation({
            query: (credentials) => ({
                url: '/auth/login',
                method: 'POST',
                data: credentials,
            }),
            invalidatesTags: ['Auth'],
        }),
        logout: builder.mutation({
            query: () => ({
                url: '/auth/logout',
                method: 'POST',
            }),
            invalidatesTags: ['Auth'],
        }),
        getMe: builder.query({
            query: () => ({url: '/auth/me', method: 'GET'}),
            providesTags: ['Auth'],
        })
    })
});

export const { useLoginMutation, useLogoutMutation } = authApi;
export const { useGetMeQuery } = authApi;