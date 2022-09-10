import { useMemo, useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { Formik } from 'formik'
import { Form, Button, Header, Modal, Icon, Segment } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { ReportReason } from 'atw-shared/utils'
import { ModalName } from 'client/utils'
import { useStoreData, useSnackBar } from 'client/hooks'
import { useCreateReport } from 'client/api'
import { toggleModal } from 'client/store/actions'
import { getQueryClient } from 'client/setup/render'

const ReportQuestionModal = () => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { displaySnackBar } = useSnackBar()
  const queryClient = getQueryClient()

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

  const {
    modal: {
      [ModalName.ReportQuestionModal]: { open },
      [ModalName.QuestionModal]: { questionId },
    },
  } = useStoreData()

  const handleSubmit = useCallback(
    ({ reason }: { reason: ReportReason }) => {
      return createReport({ questionId, reportReason: reason })
    },
    [questionId]
  )

  const onCancel = () => {
    if (!queryClient.isFetching() && !queryClient.isMutating()) {
      dispatch(toggleModal(ModalName.ReportQuestionModal, false))
    }
  }

  return useMemo(() => {
    if (!open) return null

    return (
      <Formik
        initialValues={{
          reason: '',
        }}
        onSubmit={handleSubmit}
      >
        {({ dirty, isValid, isSubmitting, handleSubmit, setFieldValue, values }) => {
          const onSubmit = () => handleSubmit()

          return (
            <Modal size="tiny" open={open} onClose={onCancel} centered={true}>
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
                  <Form loading={isCreatingReport} onSubmit={handleSubmit}>
                    <Form.Checkbox
                      label={t('app.modals.reportQuestion.reasons.duplicate')}
                      value={ReportReason.Duplicate}
                      checked={values.reason === ReportReason.Duplicate}
                      onChange={(e, data) => setFieldValue('reason', data.value)}
                      radio
                      style={{ marginBottom: 10 }}
                    />
                    <Form.Checkbox
                      label={t('app.modals.reportQuestion.reasons.badContent')}
                      value={ReportReason.BadContent}
                      checked={values.reason === ReportReason.BadContent}
                      onChange={(e, data) => setFieldValue('reason', data.value)}
                      radio
                      style={{ marginBottom: 10 }}
                    />
                    <Form.Checkbox
                      label={t('app.modals.reportQuestion.reasons.wrongLanguage')}
                      value={ReportReason.WrongLanguage}
                      checked={values.reason === ReportReason.WrongLanguage}
                      onChange={(e, data) => setFieldValue('reason', data.value)}
                      radio
                    />
                  </Form>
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
                    disabled={!dirty || !isValid || isSubmitting || isCreatingReport}
                    content={t('common.buttons.report')}
                    color="red"
                    onClick={onSubmit}
                  />
                </Button.Group>
              </Modal.Actions>
            </Modal>
          )
        }}
      </Formik>
    )
  }, [open, isCreatingReport])
}

export default ReportQuestionModal
