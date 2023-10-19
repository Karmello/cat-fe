import { useMemo } from 'react'
import { Loader as SemanticLoader, LoaderProps } from 'client/semantic-imports'

import styles from './app-loader.module.scss'

const AppLoader = (props: LoaderProps) => {
  return useMemo(() => {
    if (!props.active) return null

    return (
      <SemanticLoader
        data-testid="app-loader"
        className={styles.appLoader}
        size="small"
        {...props}
      />
    )
  }, [props])
}

export default AppLoader
