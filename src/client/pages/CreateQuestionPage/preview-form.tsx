import { useTranslation } from 'react-i18next'
import { Divider, Button, Form, Checkbox, Segment, Header } from 'semantic-ui-react'
import { FormikProps } from 'formik'

import { CreateQuestionFormValues, QuestionSubmitFormValues } from 'client/utils'

import { useContext } from './context'

type Props = {
  formikProps: FormikProps<CreateQuestionFormValues>
}

const PreviewForm = ({ formikProps }: Props) => {
  const { t } = useTranslation()

  const { values, isSubmitting, handleSubmit, setFieldValue } = formikProps
  const { currentViewNum, setCurrentViewNum } = useContext()

  if (currentViewNum !== 2) return null

  const onSubmitBtnClick = () => handleSubmit()

  const onGoBack = () => {
    setCurrentViewNum(1)
    window.scrollTo(0, 0)
  }

  const {
    text,
    answers,
    options: { multipleChoice, maxSelectable },
  } = values

  return (
    <div style={{ maxWidth: '450px', margin: ' 0 auto' }}>
      <Segment basic>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <Header as="h5">
              <Header style={{ fontStyle: 'italic' }}>{text}</Header>
            </Header>
          </div>
        </div>
        <Divider section />
        {answers
          .filter(answer => answer.text)
          .map(({ text }, i) => {
            const _values = values as unknown as QuestionSubmitFormValues
            const name = multipleChoice ? `answers[${i}].selected` : 'answer'
            const onAnswerChange = (e, { value }) => {
              if (multipleChoice) {
                // const numOfSelected = _values.answers.filter(item => item.selected).length
                // setFieldValue(
                //   name,
                //   numOfSelected < maxSelectable ? !_values.answers[i].selected : false
                // )
              } else {
                setFieldValue(name, value)
              }
            }
            return (
              <div key={i}>
                <Form.Field
                  name={name}
                  control={Checkbox}
                  label={text}
                  value={String(i)}
                  // checked={
                  //   multipleChoice
                  //     ? _values.answers[i].selected
                  //     : _values.answer === String(i)
                  // }
                  onChange={onAnswerChange}
                  radio={!multipleChoice}
                  disabled={isSubmitting}
                  style={{ marginBottom: i < answers.length - 1 ? 10 : 0 }}
                />
              </div>
            )
          })}
        <Divider section />
        <Button.Group floated="right">
          <Button color="blue" onClick={() => !isSubmitting && onGoBack()} basic>
            {t('createQuestionPage.buttons.back')}
          </Button>
          <Button
            color="blue"
            loading={isSubmitting}
            onClick={() => !isSubmitting && onSubmitBtnClick()}
          >
            {t('createQuestionPage.buttons.create')}
          </Button>
        </Button.Group>
      </Segment>
    </div>
  )
}

export default PreviewForm
