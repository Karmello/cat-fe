/* eslint-disable indent */
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { useForm, UseFormReset, Controller } from 'react-hook-form'
import { Divider, Form, Segment, Button } from 'semantic-ui-react'
import values from 'lodash/values'

import { ModalName, QuestionSubmitFormValues, State } from 'client/utils'
import { useCreateAnswer, useGetQuestion, useUpdateAnswer } from 'client/api'
import { toggleModal } from 'client/store/actions'
import { useQuestionContext } from 'client/hooks'

import {
  displaySnackBar,
  getSubmitQuestionInitialValues,
  isAccountConfirmed,
} from 'client/services'

import NumOfAnswersInfo from '../NumOfAnswersInfo/num-of-answers-info'
import AnswersListItem from '../AnswersListItem/answers-list-item'

import globalStyles from 'src/client/styles/globals.module.scss'

const SubmitForm = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  const { accountStatus } = useSelector((state: State) => state.app)

  const { currentQuestion, isInReanswerMode, setIsInReanswerMode, isMakingRequest } =
    useQuestionContext()

  const { mutateAsync: createAnswer, isLoading: isCreatingAnswer } = useCreateAnswer()
  const { mutateAsync: updateAnswer, isLoading: isUpdatingAnswer } = useUpdateAnswer()

  const { refetch: refetchQuestion } = useGetQuestion({
    questionId: currentQuestion?._id.toString(),
  })

  const isLoading = isCreatingAnswer || isUpdatingAnswer
  const isDisabled = isMakingRequest || isCreatingAnswer || isUpdatingAnswer

  const defaultValues = getSubmitQuestionInitialValues(
    isInReanswerMode ? currentQuestion : null
  )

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
  }, [currentQuestion._id, reset])

  const {
    options,
    selectableOptions: { exact, range },
  } = currentQuestion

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
        return createAnswer({ question: currentQuestion, formValues })
          .then(() => {
            refetchQuestion().then(
              () => reset(),
              () => reset()
            )
          })
          .catch(err => {
            if (err?.msg) {
              displaySnackBar(err.msg)
              dispatch(toggleModal(ModalName.QuestionModal, false, null))
            }
          })
      } else {
        return updateAnswer({ question: currentQuestion, formValues })
          .then(() => {
            refetchQuestion().then(
              () => {
                reset()
                setIsInReanswerMode(false)
              },
              () => {
                reset()
                setIsInReanswerMode(false)
              }
            )
          })
          .catch(err => {
            if (err?.msg) {
              displaySnackBar(err.msg)
              dispatch(toggleModal(ModalName.QuestionModal, false, null))
            }
          })
      }
    } else {
      dispatch(toggleModal(ModalName.NoAccessModal, true))
    }
  }

  return (
    <Segment basic>
      <NumOfAnswersInfo missingAnswersNo={missingAnswersNo} />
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
                      key={currentQuestion._id.toString() + '_' + i}
                      index={i}
                      disabled={isDisabled}
                      leftCell={{
                        checkBox: {
                          value: i,
                          checked: Boolean(votes[i]),
                          onClick,
                        },
                      }}
                      middleCell={{
                        header: {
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
        <Divider hidden section />
        <div className={globalStyles.centered}>
          <Button
            type="submit"
            content={t('common.buttons.vote')}
            disabled={!isValid || !isDirty || missingAnswersNo > 0}
            loading={isLoading}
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
    </Segment>
  )
}

export default SubmitForm
