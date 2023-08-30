import { useMemo } from 'react'
import { Loader as SemanticLoader, LoaderProps } from 'semantic-ui-react'

import styles from './loader.module.scss'

const Loader = (props: LoaderProps) => {
  return useMemo(() => {
    if (!props.active) return null

    return (
      <SemanticLoader
        data-testid="ui-loader"
        className={styles.loader}
        size="small"
        {...props}
      />
    )
  }, [props])
}

export default Loader
