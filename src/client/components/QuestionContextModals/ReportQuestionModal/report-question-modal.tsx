import { useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { useQueryClient } from '@tanstack/react-query'
import { Form, Button, Header, Divider } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import values from 'lodash/values'

import { ReportReason } from 'atw-shared/utils'
import { displaySnackBar } from 'client/services'
import { useCreateReport } from 'client/api'
import { ModalDialog } from 'client/ui-building-blocks'
import { useModalDialogContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './report-question-modal.module.scss'

type Props = {
  questionId: string
}

type FormValues = {
  reasons: ReportReason[]
}

const ReportQuestionModal = ({ questionId }: Props) => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()

  const { showReportQuestionModal, toggleReportQuestionModal, toggleQuestionModal } =
    useModalDialogContext()

  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
  } = useForm<FormValues, undefined, FormValues>({
    defaultValues: {
      reasons: [],
    },
  })

  const { mutateAsync: createReport, isLoading: isCreatingReport } = useCreateReport()

  useEffect(() => {
    if (!showReportQuestionModal) {
      reset()
    }
  }, [showReportQuestionModal, reset])

  const onClose = () => {
    if (!queryClient.isFetching() && !queryClient.isMutating()) {
      toggleReportQuestionModal(false)
    }
  }

  if (!showReportQuestionModal) return null

  return (
    <ModalDialog
      open={showReportQuestionModal}
      iconName="bug"
      title={t('app.modals.reportQuestion.header')}
      Content={() => (
        <>
          <Header as="h4" className={globalStyles.normalWeightText}>
            {t('app.modals.reportQuestion.description')}
          </Header>
          <Divider hidden />
          <Form>
            <Controller
              control={control}
              name="reasons"
              rules={{
                required: true,
              }}
              render={({ field: { value: reasons, onChange } }) => {
                return (
                  <>
                    {values(ReportReason).map(key => (
                      <Form.Checkbox
                        className={styles.reasonParagraph}
                        key={key}
                        label={
                          t('app.modals.reportQuestion.reasons', {
                            returnObjects: true,
                          })[key]
                        }
                        value={key}
                        checked={reasons.includes(key)}
                        disabled={isCreatingReport}
                        onChange={(e, data) => {
                          if (e) {
                            const index = reasons.indexOf(data.value as ReportReason)
                            if (index > -1) {
                              reasons.splice(index, 1)
                            } else {
                              reasons.push(data.value as ReportReason)
                            }
                            onChange({ target: { value: reasons } })
                          }
                        }}
                      />
                    ))}
                  </>
                )
              }}
            />
          </Form>
        </>
      )}
      Actions={() => (
        <>
          <Button
            type="submit"
            loading={isCreatingReport}
            disabled={Boolean(errors.reasons) || !isDirty}
            content={t('common.buttons.report')}
            onClick={handleSubmit(({ reasons }) => {
              return createReport({
                questionId,
                reasons,
              })
                .then(data => {
                  toggleReportQuestionModal(false)
                  if (data?.msg) {
                    displaySnackBar(data.msg)
                  }
                })
                .catch(err => {
                  toggleReportQuestionModal(false)
                  toggleQuestionModal(false)
                  if (err?.msg) {
                    displaySnackBar(err.msg)
                  }
                })
            })}
            className={globalStyles.warningBtn}
          />
          <Button
            disabled={isCreatingReport}
            content={t('common.buttons.cancel')}
            onClick={onClose}
            className={globalStyles.secondaryBtn}
          />
        </>
      )}
      onClose={onClose}
    />
  )
}

export default ReportQuestionModal
