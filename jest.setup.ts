import React from 'react';

jest.mock('@/env', () => ({
  BASE_URL: 'https://dummyjson.com',
}));

export const mockAxiosInstance = {
  interceptors: {
    request: { use: jest.fn() },
    response: { use: jest.fn() },
  },
  get: jest.fn(),
  post: jest.fn(),
  put: jest.fn(),
  delete: jest.fn(),
  isAxiosError: jest.fn(),
};

jest.mock('axios', () => {
  return {
    create: jest.fn(() => mockAxiosInstance),
    isAxiosError: jest.fn(),
  };
});

global.MessageChannel = class {
  port1 = { postMessage: () => {} }
  port2 = { postMessage: () => {} }
} as any

global.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
}

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {}, // deprecated
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
})

// заменяем методы на jest.fn()
jest.mock('antd', () => {
  const antd = jest.requireActual('antd')
  return {
    ...antd,
    notification: {
      open: jest.fn(),
      success: jest.fn(),
      error: jest.fn(),
      info: jest.fn(),
      warning: jest.fn(),
    },
  }
})

global.React = React;