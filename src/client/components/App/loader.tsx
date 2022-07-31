import React, { useMemo } from 'react'
import { Loader as SemanticLoader } from 'semantic-ui-react'

import { useStoreData } from 'client/hooks'
import dict from 'dictionary/index'

const Loader = () => {
  const {
    app: { isLoading },
  } = useStoreData()

  return useMemo(() => {
    if (!isLoading) return null
    return <SemanticLoader indeterminate active={true} content={dict.app.appLoader.content} />
  }, [isLoading])
}

export default Loader
