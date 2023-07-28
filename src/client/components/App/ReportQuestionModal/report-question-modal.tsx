import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useForm, Controller } from 'react-hook-form'
import { useQueryClient } from '@tanstack/react-query'
// import { DevTool } from '@hookform/devtools'
import { Form, Button, Header, Modal, Icon, Segment, Divider } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import values from 'lodash/values'

import { ReportReason } from 'atw-shared/utils'
import { ModalName, State } from 'client/utils'
import { useSnackBar } from 'client/hooks'
import { useCreateReport } from 'client/api'
import { toggleModal } from 'client/store/actions'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './report-question-modal.module.scss'

type FormValues = {
  reasons: ReportReason[]
}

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
    formState: { errors, isDirty },
    reset,
  } = useForm<FormValues, undefined, FormValues>({
    defaultValues: {
      reasons: [],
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
          <Header
            as="h4"
            icon={<Icon name="bug" />}
            content={t('app.modals.reportQuestion.header')}
            className={globalStyles.text}
          />
        }
      />
      <Modal.Content>
        <Segment basic>
          <Header as="h4" className={globalStyles.text}>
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
          {/* <DevTool control={control} placement="top-left" /> */}
        </Segment>
      </Modal.Content>
      <Modal.Actions>
        <Button
          type="submit"
          loading={isCreatingReport}
          disabled={Boolean(errors.reasons) || !isDirty}
          content={t('common.buttons.report')}
          onClick={handleSubmit(({ reasons }) => {
            return createReport({ questionId, reasons })
          })}
          className={globalStyles.warningBtn}
        />
        <Button
          disabled={isCreatingReport}
          content={t('common.buttons.cancel')}
          onClick={onCancel}
          className={globalStyles.secondaryBtn}
        />
      </Modal.Actions>
    </Modal>
  )
}

export default ReportQuestionModal
