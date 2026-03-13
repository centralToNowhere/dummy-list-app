import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { notification } from 'antd'
import { ProductsPage } from '../pages/ProductsPage/ProductsPage'
import { StoreProvider } from '../contexts/StoreContext'
import { createStore } from '../stores/CoreStore'
import { BrowserRouter as Router } from 'react-router-dom'
import { mockAxiosInstance } from '@/../jest.setup'

describe('ProductsPage', () => {
  beforeEach(() => {
    ;(mockAxiosInstance.get as jest.Mock).mockResolvedValueOnce({
      data: {
        products: [
          {
            id: 1,
            title: 'Product 1',
            brand: 'Brand 1',
            sku: 'SKU1',
            rating: 4.5,
            price: 100,
          },
          {
            id: 2,
            title: 'Product 2',
            brand: 'Brand 2',
            sku: 'SKU2',
            rating: 2.5,
            price: 200,
          },
        ],
        total: 2,
      },
    })
  })

  it('should render product table with columns', async () => {
    const store = createStore()
    store.usersStore.setUser({ id: 1, username: 'test', email: 'test@test.com', firstName: 'Test', lastName: 'User', gender: 'male', image: '' } as any)

    render(
      <Router>
        <StoreProvider store={store}>
          <ProductsPage />
        </StoreProvider>
      </Router>
    )

    await waitFor(() => {
      expect(screen.getAllByText('Наименование')[0]).toBeInTheDocument()
      expect(screen.getAllByText('Вендор')[0]).toBeInTheDocument()
      expect(screen.getAllByText('Артикул')[0]).toBeInTheDocument()
      expect(screen.getAllByText('Оценка')[0]).toBeInTheDocument()
      expect(screen.getAllByText('Цена, ₽')[0]).toBeInTheDocument()
    })
  })

  it('should render add button', () => {
    const store = createStore()
    store.usersStore.setUser({ id: 1, username: 'test', email: 'test@test.com', firstName: 'Test', lastName: 'User', gender: 'male', image: '' } as any)

    render(
      <Router>
        <StoreProvider store={store}>
          <ProductsPage />
        </StoreProvider>
      </Router>
    )

    expect(screen.getByRole('button', { name: /добавить/i })).toBeInTheDocument()
  })

  it('should open add product modal when clicking Добавить button', async () => {
    const store = createStore()
    store.usersStore.setUser({ id: 1, username: 'test', email: 'test@test.com', firstName: 'Test', lastName: 'User', gender: 'male', image: '' } as any)
    const user = userEvent.setup()

    render(
      <Router>
        <StoreProvider store={store}>
          <ProductsPage />
        </StoreProvider>
      </Router>
    )

    await user.click(screen.getByRole('button', { name: /добавить/i }))

    await waitFor(() => {
      expect(screen.getByText('Добавить новый товар')).toBeInTheDocument()
    })
  })

  it('should add a new product when form is submitted', async () => {
    const store = createStore()
    store.usersStore.setUser({ id: 1, username: 'test', email: 'test@test.com', firstName: 'Test', lastName: 'User', gender: 'male', image: '' } as any)
    const user = userEvent.setup()

    render(
      <Router>
        <StoreProvider store={store}>
          <ProductsPage />
        </StoreProvider>
      </Router>
    )

    await user.click(screen.getByRole('button', { name: /добавить/i }))

    await waitFor(() => {
      expect(screen.getByText('Добавить новый товар')).toBeInTheDocument()
    })

    const titleInput = screen.getByLabelText('Наименование', { selector: 'input' })
    const brandInput = screen.getByLabelText('Вендор', { selector: 'input' })
    const skuInput = screen.getByLabelText('Артикул', { selector: 'input' })
    const priceInput = screen.getByLabelText('Цена', { selector: 'input' })
    const thumbnail = screen.getByLabelText('Превью изображения', { selector: 'input' })

    await user.type(titleInput, 'New Product')
    await user.type(brandInput, 'New Brand')
    await user.type(skuInput, 'NEW-SKU')
    await user.type(priceInput, '999')
    await user.type(thumbnail, "https://expample.com")

    const okButton = screen.getAllByRole('button', { name: /добавить/i })[0]
    await user.click(okButton)

    waitFor(() => {
      expect(notification.success).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Товар добавлен!',
          description: 'Товар был успешно добавлен!',
          duration: 2,
        })
      )
    })
  })
})
