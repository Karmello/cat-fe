import { useState, useMemo, CSSProperties, useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { Formik } from 'formik'
import { Form, Button, Header, Modal, Icon, Segment } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { ReportReason } from 'atw-shared/utils'
import { ModalName, AppSnackBarType } from 'client/utils'
import { useStoreData } from 'client/hooks'
import { createQuestionReportRequest } from 'client/http'
import { toggleModal, toggleSnackBar } from 'client/store/actions'

const modalStyle = {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
} as CSSProperties

const ReportQuestionModal = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const dispatch = useDispatch()
  const { t } = useTranslation()

  const {
    modal: {
      [ModalName.ReportQuestionModal]: { open },
    },
    api: { question },
  } = useStoreData()

  const handleSubmit = useCallback(
    ({ reason }: { reason: ReportReason }) => {
      setIsLoading(true)
      createQuestionReportRequest(question, reason).then(
        () => {
          setIsLoading(false)
          dispatch(toggleModal(ModalName.ReportQuestionModal, false))
          dispatch(
            toggleSnackBar(
              AppSnackBarType.Success,
              t('app.modals.reportQuestion.msgs.questionReportedMsg')
            )
          )
        },
        () => {
          setIsLoading(false)
          dispatch(toggleModal(ModalName.ReportQuestionModal, false))
          dispatch(
            toggleSnackBar(
              AppSnackBarType.Error,
              t('app.modals.reportQuestion.msgs.questionAlreadyReportedMsg')
            )
          )
        }
      )
    },
    [question]
  )

  const onCancel = useCallback(() => {
    dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
    dispatch(toggleModal(ModalName.ReportQuestionModal, false))
  }, [])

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
            <Modal
              size="mini"
              open={open}
              onClose={onCancel}
              centered={true}
              style={modalStyle}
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
                  <Form loading={isLoading} onSubmit={handleSubmit}>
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
                    disabled={isLoading}
                    content={t('common.buttons.cancel')}
                    onClick={onCancel}
                  />
                  <Button
                    type="submit"
                    disabled={!dirty || !isValid || isSubmitting || isLoading}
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
  }, [open, isLoading])
}

export default ReportQuestionModal
