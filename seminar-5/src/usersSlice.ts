import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from './store'

export interface User {
  id: string
  name: string
}

interface UsersState {
  list: User[]
}

const initialState: UsersState = {
  list: [
    { id: '1', name: 'Алиса' },
    { id: '2', name: 'Боб' },
    { id: '3', name: 'Чарли' },
  ],
}

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    updateUserName(state, action: PayloadAction<{ id: string; name: string }>) {
      const { id, name } = action.payload
      const user = state.list.find((u) => u.id === id)
      if (user) {
        user.name = name
      }
    },
  },
})

export const { updateUserName } = usersSlice.actions
export const usersReducer = usersSlice.reducer

export const selectUsers = (state: RootState) => state.users.list
export const selectUserById = (id: string) => (state: RootState) =>
  state.users.list.find((u) => u.id === id) ?? null

