import { types, Instance } from 'mobx-state-tree'
import { AsyncTask, runTask } from 'mst-async-task'
import { AuthApi } from '@/dataProvider/dummyJSONProvider/auth'

export const User = types.model('User', {
  id: types.number,
  username: types.string,
  email: types.string,
  firstName: types.string,
  lastName: types.string,
  gender: types.string,
  image: types.string,
})

export const UsersStore = types
  .model('UsersStore', {
    currentUser: types.maybeNull(User),
    token: types.maybeNull(types.string),
    rememberMe: false,
    loginTask: types.optional(AsyncTask, {})
  })
  .actions((self) => ({
    login: (username: string, password: string, rememberMe: boolean) => runTask(self.loginTask, function* ({ exec }) {
      const data = yield AuthApi.login({
        username,
        password
      });

      exec(() => {
        self.currentUser = data.user
        self.token = data.accessToken
        self.rememberMe = rememberMe

        if (rememberMe) {
          localStorage.setItem('authToken', data.accessToken)
          localStorage.setItem('rememberMe', 'true')
        }
      })
    }),

    logout() {
      self.currentUser = null
      self.token = null
      self.rememberMe = false
      localStorage.removeItem('authToken')
      localStorage.removeItem('rememberMe')
    },

    setToken(token: string) {
      self.token = token
    },

    setUser(user: Instance<typeof User>) {
      self.currentUser = user
    },

    setRememberMe(value: boolean) {
      self.rememberMe = value
    },
  }))

export type IUsersStore = Instance<typeof UsersStore>
