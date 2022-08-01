import { useStoreData } from 'client/hooks'
import { PageKey } from 'client/utils'

import ContextMenu from './ContextMenu/context-menu'
import Heading from './Heading/heading'
import Nav from './Nav/nav'
import SubmitForm from './SubmitForm/submit-form'

const Question = () => {
  const {
    app: { currenPageKey },
  } = useStoreData()

  const displayNav = currenPageKey !== PageKey.QuestionPage

  return (
    <>
      <div style={{ display: 'flex' }}>
        <div style={{ flex: 1 }}>{displayNav && <Nav />}</div>
        <ContextMenu />
      </div>
      <Heading />
      {/* <SubmitForm /> */}
    </>
  )
}

export default Question
