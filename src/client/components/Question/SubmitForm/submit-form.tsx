/* eslint-disable indent */
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm, UseFormReset, Controller } from 'react-hook-form'
import { Divider, Form, Button } from 'semantic-ui-react'
import values from 'lodash/values'

import { IQuestion } from 'atw-shared/utils'
import { QuestionSubmitFormValues } from 'client/utils'
import { useCreateAnswer, useGetQuestion, useUpdateAnswer } from 'client/api'
import { useAppContext, useQuestionContext, useModalDialogContext } from 'client/hooks'

import {
  displaySnackBar,
  getAccountStatus,
  getSubmitQuestionInitialValues,
  isAccountConfirmed,
} from 'client/services'

import NumOfAnswersInfo from '../NumOfAnswersInfo/num-of-answers-info'
import AnswersListItem from '../AnswersListItem/answers-list-item'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  question: IQuestion
}

const SubmitForm = ({ question }: Props) => {
  const { t } = useTranslation()

  const {
    toggleNoAccessModal,
    toggleQuestionModal,
    setActiveQuestionId,
    setActiveQuestionNo,
  } = useModalDialogContext()

  const { authUser } = useAppContext()
  const accountStatus = getAccountStatus(authUser)

  const { isInReanswerMode, setIsInReanswerMode, isMakingRequest, setCurrentQuestion } =
    useQuestionContext()

  const { mutateAsync: createAnswer, isLoading: isCreatingAnswer } = useCreateAnswer()
  const { mutateAsync: updateAnswer, isLoading: isUpdatingAnswer } = useUpdateAnswer()

  const { refetch: refetchQuestion } = useGetQuestion({
    questionId: question?._id.toString(),
  })

  const isLoading = isMakingRequest || isCreatingAnswer || isUpdatingAnswer

  const defaultValues = getSubmitQuestionInitialValues(isInReanswerMode ? question : null)

  const {
    control,
    handleSubmit,
    formState: { isDirty, isValid },
    reset,
    watch,
  } = useForm({
    mode: 'onChange',
    defaultValues,
  })

  const votes = watch('votes')

  useEffect(() => {
    reset()
  }, [question._id, reset])

  const {
    options,
    selectableOptions: { exact, range },
  } = question

  const selectedAnswersCount = values(votes).filter(selected => selected).length

  const missingAnswersNo = exact
    ? exact - selectedAnswersCount
    : range.min - selectedAnswersCount

  const onCancelClick = () => {
    setIsInReanswerMode(false)
  }

  const onResetClick = () => {
    if (!isLoading) reset()
  }

  const onSubmit = async (
    formValues: QuestionSubmitFormValues,
    reset: UseFormReset<QuestionSubmitFormValues>
  ): Promise<unknown> => {
    if (isAccountConfirmed(accountStatus)) {
      if (!values(formValues.votes).some(selected => selected)) return

      if (!isInReanswerMode) {
        return createAnswer({ question, formValues })
          .then(() => {
            refetchQuestion().then(
              res => {
                setCurrentQuestion(res.data.data[0])
                reset()
              },
              () => {
                setCurrentQuestion(null)
                reset()
              }
            )
          })
          .catch(err => {
            if (err?.msg) {
              toggleQuestionModal(false)
              setActiveQuestionId(null)
              setActiveQuestionNo(undefined)
              displaySnackBar(err.msg)
            }
          })
      } else {
        return updateAnswer({ question, formValues })
          .then(() => {
            refetchQuestion().then(
              res => {
                reset()
                setCurrentQuestion(res.data.data[0])
                setIsInReanswerMode(false)
              },
              () => {
                reset()
                setCurrentQuestion(null)
                setIsInReanswerMode(false)
              }
            )
          })
          .catch(err => {
            if (err?.msg) {
              toggleQuestionModal(false)
              setActiveQuestionId(null)
              setActiveQuestionNo(undefined)
              displaySnackBar(err.msg)
            }
          })
      }
    } else {
      toggleNoAccessModal(true)
    }
  }

  return (
    <>
      <NumOfAnswersInfo question={question} missingAnswersNo={missingAnswersNo} />
      <Divider hidden />
      <Form
        onSubmit={handleSubmit(data => {
          return onSubmit(data, reset)
        })}
      >
        <Controller
          control={control}
          name="votes"
          rules={{
            required: t('common.validation.required'),
          }}
          render={({ field: { value: votes, onChange } }) => {
            return (
              <>
                {options.map((answer, i) => {
                  const onClick = () => {
                    // selecting not selected
                    if (!votes[i]) {
                      const selectedCount = values(votes).filter(
                        selected => selected
                      ).length
                      if (
                        (exact && selectedCount === exact) ||
                        (!exact && selectedCount === range.max)
                      ) {
                        const lastSelectedIndex = values(votes).lastIndexOf(true)
                        if (lastSelectedIndex !== -1) {
                          votes[lastSelectedIndex] = false
                        }
                      }
                      votes[i] = true

                      // deselecting
                    } else {
                      votes[i] = false
                    }
                    onChange({ target: { value: votes } })
                  }

                  return (
                    <AnswersListItem
                      key={question._id.toString() + '_' + i}
                      index={i}
                      disabled={isLoading}
                      isLast={i === options.length - 1}
                      leftCell={{
                        checkBox: {
                          value: i,
                          checked: Boolean(votes[i]),
                          onClick,
                        },
                      }}
                      middleCell={{
                        header: {
                          content: answer,
                          onClick,
                        },
                      }}
                    />
                  )
                })}
              </>
            )
          }}
        />
        <Divider hidden />
        <div className={globalStyles.centered}>
          <Button
            type="submit"
            content={t('common.buttons.vote')}
            disabled={isMakingRequest || !isValid || !isDirty || missingAnswersNo > 0}
            loading={isCreatingAnswer || isUpdatingAnswer}
            className={globalStyles.primaryBtn}
          />
          <Button
            id="submit-form-reset-btn"
            type="reset"
            content={t('common.buttons.reset')}
            disabled={isLoading || !isValid || !isDirty}
            onClick={onResetClick}
            className={globalStyles.secondaryBtn}
          />
          {isInReanswerMode && (
            <Button
              className={globalStyles.secondaryBtn}
              content={t('common.buttons.cancel')}
              onClick={onCancelClick}
            />
          )}
        </div>
      </Form>
      <Divider section hidden />
    </>
  )
}

export default SubmitForm
