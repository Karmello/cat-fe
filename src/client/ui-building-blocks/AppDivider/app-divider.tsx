import { Divider } from 'client/semantic-imports'

import { Size } from '..'

import styles from './app-divider.module.scss'

type AppDividerProps = {
  size?: Size
  border?: boolean
}

const AppDivider = (props: AppDividerProps) => {
  const { size = 'S3', border = false } = props

  const hidden = !border

  switch (size) {
    case 'S1':
      return (
        <Divider
          className={styles.appDivider}
          hidden={hidden}
          style={{ margin: '2px 0' }}
        />
      )

    case 'S2':
      return (
        <Divider
          className={styles.appDivider}
          hidden={hidden}
          style={{ margin: '5px 0' }}
        />
      )

    case 'S3':
      return <Divider className={styles.appDivider} hidden={hidden} />

    case 'S4':
      return (
        <>
          <Divider hidden />
          <Divider className={styles.appDivider} hidden={hidden} />
          <Divider hidden />
        </>
      )

    case 'S5':
      return (
        <>
          <Divider hidden />
          <Divider hidden />
          <Divider className={styles.appDivider} hidden={hidden} />
          <Divider hidden />
          <Divider hidden />
        </>
      )

    case 'S6':
      return (
        <>
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
          <Divider className={styles.appDivider} section hidden={hidden} />
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
        </>
      )

    case 'S7':
      return (
        <>
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
          <Divider className={styles.appDivider} section hidden={hidden} />
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
        </>
      )
  }
}

export default AppDivider
