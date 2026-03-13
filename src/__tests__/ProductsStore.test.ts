import { ProductsStore } from '../stores/ProductsStore'
import { mockAxiosInstance } from '@/../jest.setup'

describe('ProductsStore', () => {
  it('should initialize with default values', () => {
    const store = ProductsStore.create({
      products: [],
      totalProducts: 0,
      error: null,
      currentPage: 1,
      pageSize: 20,
      searchQuery: '',
      sortBy: null,
      sortOrder: 'asc',
      newProducts: [],
    })

    expect(store.products.length).toBe(0)
    expect(store.totalProducts).toBe(0)
    expect(store.currentPage).toBe(1)
    expect(store.pageSize).toBe(20)
  })

  it('should fetch products successfully', async () => {
    const store = ProductsStore.create({
      products: [],
      totalProducts: 0,
      error: null,
      currentPage: 1,
      pageSize: 20,
      searchQuery: '',
      sortBy: null,
      sortOrder: 'asc',
      newProducts: [],
    })

    ;(mockAxiosInstance.get as jest.Mock).mockResolvedValueOnce({
      data: {
        products: [
          { id: 1, title: 'Product 1', brand: 'Brand 1', sku: 'SKU1', rating: 4.5, price: 100 },
        ],
        total: 1,
      },
    })

    await store.fetchProducts()
    expect(store.products.length).toBe(1)
    expect(store.products[0].title).toBe('Product 1')
  })

  it('should add a new product', () => {
    const store = ProductsStore.create({
      products: [],
      totalProducts: 0,
      error: null,
      currentPage: 1,
      pageSize: 20,
      searchQuery: '',
      sortBy: null,
      sortOrder: 'asc',
      newProducts: [],
    })

    store.addProduct({
      title: 'New Product',
      category: 'New Category',
      brand: 'New Brand',
      sku: 'NEW-SKU',
      rating: 5,
      price: 999,
      thumbnail: 'https://picsum.photos/536/354'
    })

    expect(store.newProducts.length).toBe(1)
    expect(store.newProducts[0].title).toBe('New Product')
  })

  it('should set page', () => {
    const store = ProductsStore.create({
      products: [],
      totalProducts: 0,
      error: null,
      currentPage: 1,
      pageSize: 20,
      searchQuery: '',
      sortBy: null,
      sortOrder: 'asc',
      newProducts: [],
    })

    store.setPage(2)
    expect(store.currentPage).toBe(2)
  })

  it('should set sorting', () => {
    const store = ProductsStore.create({
      products: [],
      totalProducts: 0,
      error: null,
      currentPage: 1,
      pageSize: 20,
      searchQuery: '',
      sortBy: null,
      sortOrder: 'asc',
      newProducts: [],
    })

    store.setSorting('title', 'desc')
    expect(store.sortBy).toBe('title')
    expect(store.sortOrder).toBe('desc')
  })
})
