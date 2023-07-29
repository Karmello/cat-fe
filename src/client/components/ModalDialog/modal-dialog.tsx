import { FunctionComponent } from 'react'
import { Icon, Modal, Header, Segment, SemanticICONS } from 'semantic-ui-react'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  open: boolean
  iconName: SemanticICONS
  title: string
  onClose: () => void
  Content: FunctionComponent
  Actions: FunctionComponent
}

const ModalDialog = ({ open, iconName, title, onClose, Content, Actions }: Props) => {
  return (
    <Modal size="tiny" centered={true} open={open} onClose={onClose}>
      <Modal.Header
        content={
          <Header
            as="h4"
            icon={<Icon name={iconName} />}
            content={title}
            className={globalStyles.text}
          />
        }
      />
      <Modal.Content>
        <Segment basic>
          <Content />
        </Segment>
      </Modal.Content>
      <Modal.Actions>
        <Actions />
      </Modal.Actions>
    </Modal>
  )
}

export default ModalDialog
