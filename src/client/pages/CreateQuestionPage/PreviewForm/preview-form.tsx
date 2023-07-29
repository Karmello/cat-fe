import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm, Controller, UseFormReturn } from 'react-hook-form'
import { Divider, Button, Form, Segment, Header, Icon, Label } from 'semantic-ui-react'
import values from 'lodash/values'

import { CreateQuestionFormValues } from 'client/utils'
import { useAppForm } from 'client/hooks'
import { useGetQuestionCategories } from 'client/api'
import SubmitForm from '../../../components/Question/SubmitForm/submit-form'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './preview-form.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
  onGoBack: () => void
  handleCreateQuestion: () => void
  isLoading: boolean
}

const PreviewForm = ({ form, onGoBack, handleCreateQuestion, isLoading }: Props) => {
  const { t } = useTranslation()
  const { getSubmitQuestionInitialValues } = useAppForm()
  const { data: questionCategories } = useGetQuestionCategories({})

  const defaultValues = getSubmitQuestionInitialValues()

  const { control, handleSubmit, watch } = useForm({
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
    <div className={styles.previewForm}>
      <Segment basic>
        {questionCategories &&
          categories?.map(categoryId => (
            <Label
              key={categoryId}
              size="large"
              content={questionCategories.find(c => c.key === categoryId).text}
              className={globalStyles.categoryChip}
            />
          ))}
        <Header as="h3" dividing className={styles.questionText}>
          {text}
        </Header>
        <Divider hidden />
        <Form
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
                className={globalStyles.text}
                as="h4"
                content={
                  exactNumOfVotes
                    ? t('common.question.selectExactly', { count: exact })
                    : t('common.question.selectBetween', { min, max })
                }
              />
            </div>
            <div style={{ marginLeft: '6px' }}>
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
                              disabled={isLoading}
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
          <Button type="submit" loading={isLoading} className={globalStyles.primaryBtn}>
            {t('createQuestionPage.buttons.create')}
          </Button>
          <Button onClick={onGoBack} className={globalStyles.secondaryBtn}>
            {t('createQuestionPage.buttons.back')}
          </Button>
        </Form>
      </Segment>
    </div>
  )
}

export default PreviewForm
