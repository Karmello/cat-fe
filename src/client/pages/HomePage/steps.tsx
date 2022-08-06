import { memo } from 'react'
import { useTranslation } from 'react-i18next'
import { Header, Icon, Grid } from 'semantic-ui-react'

const Steps = () => {
  const { t } = useTranslation()

  return (
    <Grid columns="3" stackable divided padded>
      <Grid.Column>
        <Header as="h4">
          <div style={{ marginBottom: '8px' }}>
            <span style={{ marginRight: '8px' }}>{t('homePage.steps.browse.title')}</span>
            <Icon name="search" color="red" />
          </div>
          <Header.Subheader>{t('homePage.steps.browse.description')}</Header.Subheader>
        </Header>
      </Grid.Column>
      <Grid.Column>
        <Header as="h4">
          <div style={{ marginBottom: '8px' }}>
            <span style={{ marginRight: '8px' }}>{t('homePage.steps.answer.title')}</span>
            <Icon name="checkmark" color="red" />
          </div>
          <Header.Subheader>{t('homePage.steps.answer.description')}</Header.Subheader>
        </Header>
      </Grid.Column>
      <Grid.Column>
        <Header as="h4">
          <div style={{ marginBottom: '8px' }}>
            <span style={{ marginRight: '8px' }}>{t('homePage.steps.create.title')}</span>
            <Icon name="write" color="red" />
          </div>
          <Header.Subheader>{t('homePage.steps.create.description')}</Header.Subheader>
        </Header>
      </Grid.Column>
    </Grid>
  )
}

export default memo(Steps)
