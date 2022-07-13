import React from 'react'
import { Loader as SemanticLoader } from 'semantic-ui-react'

import { ModalName } from 'utils/index'
import { useStoreData } from 'client/hooks'
import dict from 'dictionary/index'

const Loader = () => {
  //
  const {
    app: { isLoading },
    modal: {
      [ModalName.QuestionModal]: { questionId },
    },
  } = useStoreData()

  if (isLoading && !questionId) {
    return <SemanticLoader indeterminate active={true} content={dict.app.appLoader.content} />
  }

  return null
}

export default Loader
