import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AuthPage } from '../pages/AuthPage'
import { StoreProvider } from '../contexts/StoreContext'
import { createStore } from '../stores/CoreStore'
import { BrowserRouter as Router } from 'react-router-dom'
import { mockAxiosInstance } from '@/../jest.setup'

describe('AuthPage', () => {
  it('should render login form with username and password fields', () => {
    const store = createStore()

    render(
      <Router>
        <StoreProvider store={store}>
          <AuthPage />
        </StoreProvider>
      </Router>
    )

    expect(screen.getByText('Логин')).toBeInTheDocument()
    expect(screen.getByText('Пароль')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('username')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('password')).toBeInTheDocument()
  })

  it('should display error message on login failure', async () => {
    const store = createStore()
    const user = userEvent.setup()

    ;(mockAxiosInstance.post as jest.Mock).mockRejectedValueOnce({
      response: {
        data: { message: 'Invalid credentials' },
      },
    })

    render(
      <Router>
        <StoreProvider store={store}>
          <AuthPage />
        </StoreProvider>
      </Router>
    )

    await user.type(screen.getByPlaceholderText('username'), 'testuser')
    await user.type(screen.getByPlaceholderText('password'), 'wrongpass')
    await user.click(screen.getByRole('button', { name: "Войти" }))

    await waitFor(() => {
      expect(screen.getByText('Login Error')).toBeInTheDocument()
    })
  })
})
