import { UsersStore } from '../stores/UsersStore'
import { mockAxiosInstance } from '@/../jest.setup'
import { AxiosError } from 'axios'

describe('UsersStore', () => {
  it('should initialize with default values', () => {
    const store = UsersStore.create({
      currentUser: null,
      token: null,
      rememberMe: false,
    })

    expect(store.currentUser).toBeNull()
    expect(store.token).toBeNull()
    expect(store.loginTask.pending).toBe(false)
    expect(store.loginTask.error).toBeUndefined()
    expect(store.rememberMe).toBe(false)
  })

  it('should set token', () => {
    const store = UsersStore.create({
      currentUser: null,
      token: null,
      rememberMe: false,
    })

    store.setToken('test-token')
    expect(store.token).toBe('test-token')
  })

  it('should logout and clear data', () => {
    const store = UsersStore.create({
      currentUser: null,
      token: 'test-token',
      rememberMe: true,
    })

    store.logout()
    expect(store.currentUser).toBeNull()
    expect(store.token).toBeNull()
    expect(store.rememberMe).toBe(false)
  })

  it('should login successfully', async () => {
    const store = UsersStore.create({
      currentUser: null,
      token: null,
      rememberMe: false,
    })

    ;(mockAxiosInstance.post as jest.Mock).mockResolvedValueOnce({
      data: {
        accessToken: 'test-token',
        user: {
          id: 1,
          username: 'testuser',
          email: 'test@test.com',
          firstName: 'Test',
          lastName: 'User',
          gender: 'male',
          image: '',
        },
      },
    })

    await store.login('testuser', 'password', false)
    expect(store.token).toBe('test-token')
    expect(store.currentUser?.username).toBe('testuser')
  })

  it('should handle login failure', async () => {
    const store = UsersStore.create({
      currentUser: null,
      token: null,
      rememberMe: false,
    })

    ;(mockAxiosInstance.post as jest.Mock).mockRejectedValueOnce({
      response: {
        data: { message: 'Invalid credentials' },
      },
    })

    await store.login('testuser', 'wrongpass', false)
    expect((store.loginTask.error as AxiosError<{ message: string }>)?.response?.data?.message).toBe('Invalid credentials')
  })
})
