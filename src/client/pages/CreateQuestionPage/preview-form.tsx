import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm, Controller, UseFormReturn } from 'react-hook-form'
import { Divider, Button, Form, Segment, Header, Icon, Label } from 'semantic-ui-react'
import values from 'lodash/values'

import { CreateQuestionFormValues } from 'client/utils'
import { useAppForm } from 'client/hooks'
import { useGetQuestionCategories } from 'client/api'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
  onGoBack: () => void
  handleCreateQuestion: () => void
}

const PreviewForm = ({ form, onGoBack, handleCreateQuestion }: Props) => {
  const { t } = useTranslation()
  const { getSubmitQuestionInitialValues } = useAppForm()
  const { data: questionCategories } = useGetQuestionCategories({})

  const defaultValues = getSubmitQuestionInitialValues()

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
    watch,
  } = useForm({
    mode: 'onChange',
    defaultValues,
  })

  const votes = watch('votes')

  useEffect(() => {
    const subscription = watch(() => null)
    return () => subscription.unsubscribe()
  }, [watch])

  const {
    categories,
    text,
    answers,
    exactNumOfVotes,
    numOfVotes: { exact, min, max },
  } = form.getValues()

  const selectedAnswersCount = values(votes).filter(selected => selected).length

  const missingAnswersNo = exactNumOfVotes
    ? exact - selectedAnswersCount
    : min - selectedAnswersCount

  return (
    <div style={{ maxWidth: '750px', margin: ' 0 auto' }}>
      <Segment basic>
        {questionCategories &&
          categories?.map(categoryId => (
            <Label
              key={categoryId}
              content={questionCategories.find(c => c.key === categoryId).text}
              color="blue"
              basic
              style={{ margin: '0 5px 0 0' }}
            />
          ))}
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
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              height: '20px',
            }}
          >
            <div>
              <Header
                as="h5"
                color="blue"
                content={
                  exactNumOfVotes
                    ? t('common.question.selectExactly', { count: exact })
                    : t('common.question.selectBetween', { min, max })
                }
              />
            </div>
            <div style={{ marginLeft: 5 }}>
              {missingAnswersNo <= 0 && (
                <Icon
                  name="check"
                  color="green"
                  style={{ position: 'relative', top: '1px' }}
                />
              )}
            </div>
          </div>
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
                        // selecting not selected
                        if (!votes[i]) {
                          const selectedCount = values(votes).filter(
                            selected => selected
                          ).length
                          if (
                            (exactNumOfVotes && selectedCount === exact) ||
                            (!exactNumOfVotes && selectedCount === max)
                          ) {
                            return
                          }
                          votes[i] = true

                          // deselecting
                        } else {
                          votes[i] = false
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
                            <span>
                              <Header
                                as="h4"
                                style={{
                                  cursor: 'pointer',
                                  lineHeight: '22px',
                                  marginLeft: 15,
                                }}
                                onClick={onClick}
                              >
                                <i>{answer}</i>
                              </Header>
                            </span>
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
