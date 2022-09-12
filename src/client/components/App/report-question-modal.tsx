import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useForm, Controller } from 'react-hook-form'
import { useQueryClient } from '@tanstack/react-query'
// import { DevTool } from '@hookform/devtools'
import { Form, Button, Header, Modal, Icon, Segment } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { ReportReason } from 'atw-shared/utils'
import { ModalName, State } from 'client/utils'
import { useSnackBar } from 'client/hooks'
import { useCreateReport } from 'client/api'
import { toggleModal } from 'client/store/actions'

const ReportQuestionModal = () => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { displaySnackBar } = useSnackBar()
  const queryClient = useQueryClient()

  const isReportQuestionModalOpen = useSelector(
    (state: State) => state.modal.REPORT_QUESTION_MODAL.open
  )
  const questionId = useSelector((state: State) => state.modal.QUESTION_MODAL.questionId)

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
    reset,
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      reason: '' as ReportReason,
    },
  })

  const { mutateAsync: createReport, isLoading: isCreatingReport } = useCreateReport({
    onSuccess: data => {
      dispatch(toggleModal(ModalName.ReportQuestionModal, false))
      if (data?.msg) {
        displaySnackBar(data.msg)
      }
    },
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  useEffect(() => {
    if (!isReportQuestionModalOpen) {
      reset()
    }
  }, [isReportQuestionModalOpen, reset])

  const onCancel = () => {
    if (!queryClient.isFetching() && !queryClient.isMutating()) {
      dispatch(toggleModal(ModalName.ReportQuestionModal, false))
    }
  }

  if (!isReportQuestionModalOpen) return null

  return (
    <Modal
      size="tiny"
      open={isReportQuestionModalOpen}
      onClose={onCancel}
      centered={true}
    >
      <Modal.Header
        content={
          <>
            <Icon name="bug" color="red" style={{ marginRight: 10 }} />
            {t('app.modals.reportQuestion.header')}
          </>
        }
      />
      <Modal.Content>
        <Segment basic>
          <Header as="h5">{t('app.modals.reportQuestion.description')}</Header>
          <Form loading={isCreatingReport}>
            <Controller
              control={control}
              name="reason"
              rules={{
                required: true,
              }}
              render={({ field: { value, onChange } }) => {
                return (
                  <>
                    <Form.Checkbox
                      label={t('app.modals.reportQuestion.reasons.duplicate')}
                      value={ReportReason.Duplicate}
                      checked={value === ReportReason.Duplicate}
                      onChange={(e, data) => {
                        if (e) {
                          // eslint-disable-next-line @typescript-eslint/no-extra-semi
                          ;(e.target as HTMLInputElement).value = String(data.value)
                          onChange(e)
                        }
                      }}
                      radio
                      style={{ marginBottom: 10 }}
                    />
                    <Form.Checkbox
                      label={t('app.modals.reportQuestion.reasons.badContent')}
                      value={ReportReason.BadContent}
                      checked={value === ReportReason.BadContent}
                      onChange={(e, data) => {
                        if (e) {
                          // eslint-disable-next-line @typescript-eslint/no-extra-semi
                          ;(e.target as HTMLInputElement).value = String(data.value)
                          onChange(e)
                        }
                      }}
                      radio
                      style={{ marginBottom: 10 }}
                    />
                    <Form.Checkbox
                      label={t('app.modals.reportQuestion.reasons.wrongLanguage')}
                      value={ReportReason.WrongLanguage}
                      checked={value === ReportReason.WrongLanguage}
                      onChange={(e, data) => {
                        if (e) {
                          // eslint-disable-next-line @typescript-eslint/no-extra-semi
                          ;(e.target as HTMLInputElement).value = String(data.value)
                          onChange(e)
                        }
                      }}
                      radio
                    />
                  </>
                )
              }}
            />
          </Form>
          {/* <DevTool control={control} placement="top-left" /> */}
        </Segment>
      </Modal.Content>
      <Modal.Actions>
        <Button.Group>
          <Button
            disabled={isCreatingReport}
            content={t('common.buttons.cancel')}
            onClick={onCancel}
          />
          <Button
            type="submit"
            disabled={
              Boolean(errors.reason) || !isDirty || isSubmitting || isCreatingReport
            }
            content={t('common.buttons.report')}
            color="red"
            onClick={handleSubmit(({ reason }) => {
              return createReport({
                questionId,
                reportReason: reason,
              })
            })}
          />
        </Button.Group>
      </Modal.Actions>
    </Modal>
  )
}

export default ReportQuestionModal
