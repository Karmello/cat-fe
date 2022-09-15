import { useTranslation } from 'react-i18next'
import { useForm, Controller } from 'react-hook-form'
import { Divider, Button, Form, Segment, Header } from 'semantic-ui-react'
import values from 'lodash/values'

import { CreateQuestionFormValues } from 'client/utils'
import { useAppForm } from 'client/hooks'

type Props = {
  onGoBack: () => void
  handleCreateQuestion: () => void
  newQuestionValues: CreateQuestionFormValues
}

const PreviewForm = ({ onGoBack, handleCreateQuestion, newQuestionValues }: Props) => {
  const { t } = useTranslation()
  const { getSubmitQuestionInitialValues } = useAppForm()

  const defaultValues = getSubmitQuestionInitialValues()

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm({
    mode: 'onChange',
    defaultValues,
  })

  const {
    text,
    answers,
    exactNumOfVotes,
    numOfVotes: { exact, min, max },
  } = newQuestionValues

  return (
    <div style={{ maxWidth: '750px', margin: ' 0 auto' }}>
      <Segment basic>
        <Header as="h5">
          <Header style={{ fontStyle: 'italic' }}>{text}</Header>
        </Header>
        <Divider hidden />
        <Form
          loading={isSubmitting}
          onSubmit={handleSubmit(() => {
            return handleCreateQuestion()
          })}
        >
          <Header
            as="h5"
            color="blue"
            content={
              exactNumOfVotes
                ? t('common.question.selectExactly', { exact })
                : t('common.question.selectBetween', { min, max })
            }
          />
          <Divider hidden />
          <Controller
            control={control}
            name="votes"
            render={({ field: { value: votes, onChange } }) => {
              return (
                <>
                  {values(answers)
                    .filter(text => text)
                    .map((answer, i) => {
                      const onClick = () => {
                        if (exactNumOfVotes) {
                          Object.keys(votes).forEach(key => {
                            votes[key] = false
                          })
                          votes[i] = true
                        } else {
                          if (!votes[i]) {
                            const selectedCount = values(votes).filter(
                              selected => selected
                            ).length
                            if (selectedCount < max) {
                              votes[i] = !votes[i]
                            }
                          } else {
                            votes[i] = !votes[i]
                          }
                        }
                        onChange({ target: { value: votes } })
                      }

                      return (
                        <div
                          key={i}
                          style={{
                            marginBottom: i < values(answers).length - 1 ? '10px' : '0',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                            }}
                          >
                            <Form.Checkbox
                              value={i}
                              checked={Boolean(votes[i])}
                              onClick={onClick}
                            />
                            <label
                              style={{
                                cursor: 'pointer',
                                lineHeight: '22px',
                                marginLeft: 15,
                              }}
                              onClick={onClick}
                            >
                              <b>
                                <i>{answer}</i>
                              </b>
                            </label>
                          </div>
                        </div>
                      )
                    })}
                </>
              )
            }}
          />
          <Divider section />
          <div style={{ textAlign: 'right' }}>
            <Button.Group>
              <Button basic color="blue" onClick={onGoBack}>
                {t('createQuestionPage.buttons.back')}
              </Button>
              <Button color="blue" type="submit">
                {t('createQuestionPage.buttons.create')}
              </Button>
            </Button.Group>
          </div>
        </Form>
      </Segment>
    </div>
  )
}

export default PreviewForm
