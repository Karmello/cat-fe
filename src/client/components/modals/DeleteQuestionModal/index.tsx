import React from 'react'
import { Form, Button, Header, Modal, Icon, Loader, Segment, Divider } from 'semantic-ui-react'

import dict from 'dictionary/index'

type TProps = {
  show: boolean
  makingRequest: boolean
  onModalClose: () => void
  onModalCancelClick: () => void
  onConfirmClick: () => void
}

export default (props: TProps) => (
  <Modal size="tiny" open={props.show} onClose={props.onModalClose}>
    <Header
      icon={<Icon name="remove circle" color="red" />}
      content={dict.modals.deleteQuestion.header}
    />
    <Modal.Content>
      {dict.modals.deleteQuestion.description}
      {props.makingRequest && (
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
        <Button
          disabled={props.makingRequest}
          content={dict.modals.buttons.back}
          onClick={props.onModalCancelClick}
        />
        <Button
          disabled={props.makingRequest}
          content={dict.modals.buttons.delete}
          onClick={props.onConfirmClick}
          color="red"
        />
      </Button.Group>
    </Modal.Actions>
  </Modal>
)
