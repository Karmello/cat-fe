import React from 'react'
import { Form, Button, Header, Modal, Icon, Loader, Segment, Divider } from 'semantic-ui-react'

import dict from 'client/components/dictionary'

export default ({
  showDeleteModal,
  isDeleting,
  onModalClose,
  onModalAcceptClick,
  onModalCancelClick,
}) => (
  <Modal size="tiny" open={showDeleteModal} onClose={onModalClose}>
    <Header icon={<Icon name="remove" color="red" />} content={dict.warning} />
    <Modal.Content>
      {dict.deleteQuestionWarning}
      {isDeleting && (
        /* istanbul ignore next */
        <Segment basic padded>
          <Divider hidden />
          <Form loading={true}>
            <Loader />
          </Form>
        </Segment>
      )}
    </Modal.Content>
    <Modal.Actions>
      <Button.Group>
        <Button disabled={isDeleting} content={dict.back} onClick={onModalCancelClick} />
        <Button
          disabled={isDeleting}
          content={dict.delete}
          onClick={onModalAcceptClick}
          color="red"
        />
      </Button.Group>
    </Modal.Actions>
  </Modal>
)
