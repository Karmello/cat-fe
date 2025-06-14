import { useTranslation } from 'react-i18next'

import {
  MessageBox,
  Paragraph,
  Form,
  FormFields,
  FormField,
  Divider,
  Button,
  FlexContainer,
} from '@karmello/ui-bb'

import { useModalDialogContext } from 'client/hooks'

import { AccountDeactivateModal } from './AccountDeactivateModal'

export const AccountDeactivateView = () => {
  const { t } = useTranslation('cat')

  const { toggleDeleteAccountModal } = useModalDialogContext()

  return (
    <>
      <MessageBox
        paragraphText={t('settingsPage.deactivation.info')}
        boxProps={{ style: { maxWidth: '500px', margin: '0 auto' } }}
      ></MessageBox>
      <Divider size="xs" />
      <Form
        config={{
          defaultValues: {
            deactivate: false,
          },
        }}
        handleSubmit={() => {
          toggleDeleteAccountModal(true)
          return Promise.resolve()
        }}
      >
        {({ formContext: { reset, watch } }) => {
          const deactivate = watch('deactivate')

          const onClose = () => {
            toggleDeleteAccountModal(false)
            reset()
          }

          return (
            <>
              <AccountDeactivateModal onClose={onClose} />
              <FormFields>
                <FlexContainer
                  style={{
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                  vGapSize="xxl"
                  hGapSize="xxl"
                >
                  <FormField
                    name="deactivate"
                    componentName="CheckBox"
                    componentProps={{
                      label: t('settingsPage.deactivation.label'),
                    }}
                  />
                  <Button type="submit" color="error" disabled={!deactivate}>
                    {t('common.buttons.deactivate')}
                  </Button>
                </FlexContainer>
              </FormFields>
            </>
          )
        }}
      </Form>
    </>
  )
}
