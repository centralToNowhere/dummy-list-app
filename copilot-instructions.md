# Main features of the project

## 1 Login/Registrations:
    Use https://dummyjson.com/auth API for user login logic
    We need field validations (both login and password is required)and error handling from API
    Also we need logic for persisting sessin token in localstorage if checkbox "Запомнить меня" is set to true

## 2 Render product list:
    2.1 Use Antd Table with extra buttons Обновить and Добавить on title row, also need table item selection with checkbox, select all logic, pagination with 20 limit
    Product has following fields (columns in table):
        thumbnail - Картинка
        title - Наименование
        category - Категория (not shown in table, but should be added in product adding form)
        brand - Вендор
        sku -  Артикул
        rating - Оценка
        price - Цена, ₽
    Use https://dummyjson.com/products for products rendering. Limit 20, with pagination at the bottom of page

    2.2 Add new product without API request. User can enter product details in dialog modal on extra button press
    Show Antd Notification card after adding new product for 2 seconds
    2.3 If product has rating below 3, then color it red. Show rating value as n of 5 (3/5 for example)

    2.3 Need sorting with https://dummyjson.com/products?sortBy for all fields
    Sorting should be persisted in localstorage. Send request with debaunce.

    2.4 Render search input above product list. Send request with debaunce. Use search?q= paramter with search query when user enters something.

    2.5 Show progress bar while fetching products.

    2.6* Write test for rendering list/adding new product/searching/sorting logic with jest and react-testing-library

# Stack
## Main
    Node 24
    Vite, react, typescript (vite@latest --template react-ts)
## Libraries
    Ant Design 6 for UI with ConfigProvider, Tailwind for layout
    React Router (fresh version)
    Mobx-state-tree as state manager, Flow for API requests async logic, mst-persist for saving table sorting and auth token in localstorage
    Jest with React-Testing-Library for testing
## Architecture
    We have two pages: Auth and Products.
    We have three stores: CoreStore, UsersStore, ProductsStore. We use hydration from localstorage on every store initialization
    When CoreStore get status "Rready" after hydration (mst-persist), run mobx reactions to fetch products data.
    Create login action call on Auth page mount.

    For UI customiztion we use Antd Design Tokens API and css modules overwrites.
    We have two layouts: CommonLayout(Product page) and CenteredLayout (Auth page). Use Tailwind for layout styling
## Styles
    Figma url https://www.figma.com/design/cFp7znuLW6F2lD6CPSZvCo/Aiti-Guru-%D1%82%D0%B5%D1%81%D1%82%D0%BE%D0%B2%D0%BE%D0%B5-%D0%B7%D0%B0%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5?node-id=1046-51&t=3iEdYIxZfJxgcbj3-0

    Generate colors from design tokens with npm run generate-colors, use them in styles and components. Do not use hardcoded colors in code, only from generated file or designTokens.ts

    Not all customization to antd works from design tokens, so we have some styles in scss files. So we overrwrite global styles of antd components in styles/customGlobal folder, for example, input.scss for input component we have not design tokens to set margin/gap between prefix icon and input field, we use css for that. If for some styles there are no design tokens, overwrite thme in scss files (button.scss, input.scss, etc), but try to keep all styles in design tokens if possible.

    1. Button sizes
        Lg
            Radius 12px
            Height 54px
        Md
            Radius 6px
            Height 42px
        Sm (Product page, add button inside table row)
            Radius 23px
            Height 27px
    2. Button types
        Primary
            Background color is #242EDB
            Color #ffffff
        Secondary
            Background color transparent
            Border 1px solid #ECECEB
        Accent (Войти button on Auth page)
            display: flex;
            flex-direction: row;
            justify-content: center;
            align-items: center;
            padding: 16px 8px;
            gap: 8px;

            background: linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.12) 100%), #242EDB;
            border: 1px solid #367AFF;
            box-shadow: 0px 8px 8px rgba(54, 122, 255, 0.03), inset 0px -2px 0px 1px rgba(0, 0, 0, 0.08);
            border-radius: 12px;
            color: #FFFFFF;

            font-family: 'Inter';
            font-style: normal;
            font-weight: 600;
            font-size: 18px;
        CustomIconButton 
            background: #242EDB;
            border-radius: 23px;
            color: #FFFFFF;
            border: none;
    3. Text
        Heading 1 (Добро пожаловать! on Auth page)
            font-family: 'Inter';
            font-style: normal;
            font-weight: 600;
            font-size: 40px;
            line-height: 110%;
            text-align: center;
            letter-spacing: -0.015em;
            color: #232323;
        Heading 2 (Товары on Products page)
            font-family: 'Inter';
            font-style: normal;
            font-weight: 700;
            font-size: 24px;
            line-height: 45px;
            leading-trim: both;
            text-edge: cap;
            color: #202020;
        Heading 3 (Все позиции on Products page)
            font-family: 'Inter';
            font-style: normal;
            font-weight: 700;
            font-size: 20px;
            line-height: 20px;
            color: #333333;
        Heading 4 (Вендор field in product row)
            font-family: 'Open Sans';
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 22px;
            leading-trim: both;
            text-edge: cap;
            text-align: center;
            color: #000000;
        Heading 5 (Наименование field in product row)
            font-family: 'Inter';
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 30px;
            leading-trim: both;
            text-edge: cap;
            color: #161919;
        Subtitle 1 (Наименование, Вендор, Артикул, Оценка, Цена on Products page)
            font-family: 'Inter';
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 30px;
            leading-trim: both;
            text-edge: cap;
            color: #B2B3B9;
            flex: none;
            order: 1;
            flex-grow: 0;
        Subtitle 2 (Category field below title field in product row)
            font-family: 'Inter';
            font-style: normal;
            font-weight: 400;
            font-size: 14px;
            line-height: 26px;
            leading-trim: both;
            text-edge: cap;
            color: #B2B3B9;
        Paragraph (Артикул, Оценка, Цена field in product row)
            font-family: 'Open Sans';
            font-style: normal;
            font-weight: 400;
            font-size: 16px;
            line-height: 22px;
            leading-trim: both;
            text-edge: cap;
            text-align: center;
            color: #000000;
        Input placeholder
            font-family: 'Inter';
            font-style: normal;
            font-weight: 400;
            font-size: 14px;
            line-height: 24px;
            color: #999999;
        Input text
            font-family: 'Inter';
            font-style: normal;
            font-weight: 500;
            font-size: 18px;
            line-height: 150%;
            color: #232323;









    

