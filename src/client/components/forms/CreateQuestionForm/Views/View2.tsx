import React from 'react'

import { Form, Button, Header, Grid, Message, Checkbox, Divider } from 'semantic-ui-react'

import dict from 'dictionary/index'

export default ({
  values,
  isSubmitting,
  currentNumOfAnswers,
  currentPreviewAnswers,
  onPreviewAnswerChange,
  onSubmitBtnClick,
  onGoBack,
}) => {
  //
  const { maxSelectable, multipleChoice } = values.options

  return (
    <>
      <Message info content={dict.createQuestionPage.preview.info(maxSelectable)} />
      <Grid stackable centered>
        <Grid.Row>
          <Grid.Column width="10">
            <Divider hidden />
            <Header as="h3" content={values.text} dividing />
            <Divider hidden />
            {values.answers.slice(0, currentNumOfAnswers).map((item, i) => (
              <Form.Field
                key={i}
                control={Checkbox}
                label={item.text}
                value={i}
                checked={currentPreviewAnswers.includes(i)}
                onChange={onPreviewAnswerChange}
                disabled={isSubmitting}
                radio={!multipleChoice}
              />
            ))}
            <Divider />
            <Button floated="right" color="blue" disabled={isSubmitting} onClick={onSubmitBtnClick}>
              {dict.createQuestionPage.buttons.create}
            </Button>
            <Button floated="right" color="blue" disabled={isSubmitting} onClick={onGoBack} basic>
              {dict.createQuestionPage.buttons.back}
            </Button>
          </Grid.Column>
        </Grid.Row>
      </Grid>
    </>
  )
}
