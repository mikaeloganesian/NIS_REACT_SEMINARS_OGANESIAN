import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export interface ApiUser {
  id: number
  name: string
  email: string
}

export interface CreateUserDto {
  name: string
  email: string
}

export interface UpdateUserDto {
  id: number
  name: string
  email: string
}

export const usersApi = createApi({
  reducerPath: 'usersApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://jsonplaceholder.typicode.com',
  }),
  tagTypes: ['Users'],
  endpoints: (build) => ({
    getUsers: build.query<ApiUser[], void>({
      query: () => '/users',
      providesTags: ['Users'],
    }),
    addUser: build.mutation<ApiUser, CreateUserDto>({
      query: (body) => ({
        url: '/users',
        method: 'POST',
        body,
      }),
    }),
    updateUser: build.mutation<ApiUser, UpdateUserDto>({
      query: ({ id, ...rest }) => ({
        url: `/users/${id}`,
        method: 'PUT',
        body: rest,
      }),
    }),
  }),
})

export const {
  useGetUsersQuery,
  useAddUserMutation,
  useUpdateUserMutation,
} = usersApi

