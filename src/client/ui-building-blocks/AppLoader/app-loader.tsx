import { ReactNode } from 'react'
import classNames from 'classnames'

import { Loader } from 'client/semantic-imports'

import styles from './app-loader.module.scss'
import classes from '../classes.module.scss'

type AppLoaderProps = {
  children?: ReactNode
  active?: boolean
  fixed?: boolean
}

const AppLoader = (props: AppLoaderProps) => {
  const { children = null, active = true, fixed = false } = props

  return (
    <span className={fixed && classes.fixed}>
      {active ? (
        <Loader
          data-testid="app-loader"
          className={classNames(styles.appLoader, fixed && classes.fixed)}
          size="small"
          active
        />
      ) : (
        children
      )}
    </span>
  )
}

export default AppLoader
