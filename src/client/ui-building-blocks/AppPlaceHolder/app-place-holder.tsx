import { ReactNode } from 'react'

import { Placeholder } from 'client/semantic-imports'

import styles from './app-place-holder.module.scss'

type AppPlaceHolderProps = {
  children: ReactNode
  loading: boolean
  width?: string
}

const AppPlaceHolder = (props: AppPlaceHolderProps) => {
  const { children, loading = false, width = '100%' } = props

  if (!loading) {
    return children
  }

  return (
    <Placeholder className={styles.appPlaceHolder} style={{ width }} fluid>
      {children}
    </Placeholder>
  )
}

export default AppPlaceHolder
