import React from 'react'
import { Layout } from 'antd'
import { observer } from 'mobx-react-lite'
import { colors } from '@/theme/Primary/colors'

const { Content } = Layout

export const CommonLayout = observer(({ children }: { children: React.ReactNode }) => {
  return (
    <Layout style={{ minHeight: '100vh', backgroundColor: colors.background.body }}>
      <Content style={{ minHeight: '100vh' }}>
        {children}
      </Content>
    </Layout>
  )
})
