import classNames from 'classnames'

import { Size } from '..'

import styles from './app-divider.module.scss'

type AppDividerProps = {
  size?: Size
  border?: boolean
}

const AppDivider = (props: AppDividerProps) => {
  const { size = 'medium', border = false } = props

  return (
    <div
      className={classNames(styles.appDivider, styles[size], border && styles.border)}
    />
  )
}

export default AppDivider
