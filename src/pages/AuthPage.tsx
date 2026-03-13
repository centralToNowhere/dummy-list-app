import { useState } from 'react'
import { Form, Input, Checkbox, Alert, Spin } from 'antd'
import { observer } from 'mobx-react-lite'
import { useNavigate } from 'react-router-dom'
import { useStore } from '@//contexts/StoreContext'
import { CenteredLayout } from '@//layouts/CenteredLayout'
import Button from '@/components/Button'
import { Typography } from '@//components/Typography'
import { Typography as AntTypography } from 'antd';
import LogoIcon from 'assets/logo.svg?react'
import UserIcon from 'assets/user.svg?react'
import PasswordIcon from 'assets/password.svg?react'
import CrossIcon from 'assets/cross.svg?react'
import EyeOffIcon from 'assets/eye-off.svg?react';
import EyeOutlined from '@ant-design/icons/EyeOutlined';
import styles from './AuthPage.module.scss'
import { isAxiosError } from 'axios'

const ERROR_LOGIN = 'Failed to login';

export const AuthPage = observer(() => {
  const store = useStore()
  const navigate = useNavigate()
  const [form] = Form.useForm()
  const [rememberMe, setRememberMe] = useState(false)

  const clearUsername = () => {
    form.setFieldsValue({ username: '' })
  }

  const error = store.usersStore.loginTask.error;
  const isLoading = store.usersStore.loginTask.pending;
  let errorMessage = ERROR_LOGIN;

  if (isAxiosError(error)) {
    errorMessage = error.response?.data?.message;
  } else {
    errorMessage = ERROR_LOGIN;
  }

  const onFinish = async (values: any) => {
    const success = await store.usersStore.login(
      values.username,
      values.password,
      rememberMe
    )

    if (success) {
      navigate('/products')
    }
  }

  const onFinishFailed = (errorInfo: any) => {
    console.log('Failed:', errorInfo)
  }

  return (
    <CenteredLayout>
      <div className={styles.authContaienrWrapper}>
        <div className={styles.authContainer}>
          <div className={styles.iconContainer}>
            <LogoIcon className={styles.icon} />
          </div>

          <div className={styles.welcomeSection}>
            <Typography variant="heading1" component="h1">
              Добро пожаловать!
            </Typography>
            <Typography 
              variant="subtitle4" 
              component="p" 
              className={styles.titleNoMargin}
            >
              Пожалуйста, авторизируйтесь
            </Typography>
          </div>

          <div className={styles.formContainer}>
            {error && (
              <Alert
                title="Login Error"
                description={errorMessage}
                type="error"
                showIcon
                className={styles.errorAlert}
              />
            )}

            <Spin spinning={isLoading}>
              <Form
                form={form}
                name="login"
                layout="vertical"
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
                autoComplete="off"
                className={styles.form}
              >
                <Form.Item
                  label={<Typography variant="inputText" component="label">Логин</Typography>}
                  name="username"
                  rules={[
                    { required: true, message: 'Please input your username!' },
                  ]}
                >
                  <Input
                    size="large"
                    prefix={<UserIcon width={24} height={24} />}
                    suffix={<CrossIcon onClick={clearUsername} width={24} height={24}/>}
                    placeholder="username"
                    disabled={isLoading}
                  />
                </Form.Item>

                <Form.Item
                  label={<Typography variant="inputText" component="label">Пароль</Typography>}
                  name="password"
                  className={styles.passwordContainer}
                  rules={[
                    { required: true, message: 'Please input your password!' },
                  ]}
                >
                  <Input.Password
                    size="large"
                    prefix={<PasswordIcon width={24} height={24}/>}
                    iconRender={(visible) => visible
                      ? <EyeOutlined width={24} height={24}/>
                      : <EyeOffIcon width={24} height={24} />}
                    placeholder="password"
                    disabled={isLoading}
                  />
                </Form.Item>

                <Form.Item className={styles.checkboxContainer}>
                  <Checkbox
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    disabled={isLoading}
                    className={styles.checkbox}
                  >
                    <Typography variant="subtitle1" component="span">
                      Запомнить данные
                    </Typography>
                  </Checkbox>
                </Form.Item>

                <Form.Item className={styles.buttonContainer}>
                  <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    loading={isLoading}
                    style={{ width: '100%' }}
                  >
                    Войти
                  </Button>
                </Form.Item>

                <div className={styles.dividerContainer}>
                  <div className={styles.orLine}></div>
                  <Typography variant="subtitle1" component="span" className={styles.orText}>
                    или
                  </Typography>
                  <div className={styles.orLine}></div>
                </div>
              </Form>
            </Spin>

            <div className={styles.createAccountContainer}>
              <Typography variant="subtitle3" component="span">
                Нет аккаунта?
              </Typography>
              <a href="#" className={styles.createLink}>
                <AntTypography.Link href={"#"}>
                  Создать
                </AntTypography.Link>
              </a>
            </div>
          </div>
        </div>
      </div>

    </CenteredLayout>
  )
})
