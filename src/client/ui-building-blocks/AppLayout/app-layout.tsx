import { ReactNode } from 'react'

import { AppDivider } from 'client/ui-building-blocks'

import styles from './app-layout.module.scss'

type AppLayoutProps = {
  children: ReactNode[]
}

const AppLayout = (props: AppLayoutProps) => {
  const { children } = props

  return (
    <div className={styles.appLayout}>
      {children.map((child: ReactNode) => (
        <>
          {child}
          <AppDivider border />
        </>
      ))}
    </div>
  )
}

export default AppLayout
