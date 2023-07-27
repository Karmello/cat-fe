import { memo } from 'react'
import { useTranslation } from 'react-i18next'
import { Header, Icon, Grid } from 'semantic-ui-react'

const Steps = () => {
  const { t } = useTranslation()

  return (
    <Grid columns="4" stackable divided>
      <Grid.Column>
        <Header as="h3">
          <div style={{ marginBottom: '8px' }}>
            <Icon name="search" color="yellow" />
            <span style={{ marginLeft: '8px' }}>{t('homePage.steps.browse.title')}</span>
          </div>
          <Header.Subheader>{t('homePage.steps.browse.description')}</Header.Subheader>
        </Header>
      </Grid.Column>
      <Grid.Column>
        <Header as="h3">
          <div style={{ marginBottom: '8px' }}>
            <Icon name="checkmark" color="yellow" />
            <span style={{ marginLeft: '8px' }}>{t('homePage.steps.answer.title')}</span>
          </div>
          <Header.Subheader>{t('homePage.steps.answer.description')}</Header.Subheader>
        </Header>
      </Grid.Column>
      <Grid.Column>
        <Header as="h3">
          <div style={{ marginBottom: '8px' }}>
            <Icon name="write" color="yellow" />
            <span style={{ marginLeft: '8px' }}>{t('homePage.steps.create.title')}</span>
          </div>
          <Header.Subheader>{t('homePage.steps.create.description')}</Header.Subheader>
        </Header>
      </Grid.Column>
      <Grid.Column>
        <Header as="h3">
          <div style={{ marginBottom: '8px' }}>
            <Icon name="share square" color="yellow" />
            <span style={{ marginLeft: '8px' }}>{t('homePage.steps.share.title')}</span>
          </div>
          <Header.Subheader>{t('homePage.steps.share.description')}</Header.Subheader>
        </Header>
      </Grid.Column>
    </Grid>
  )
}

export default memo(Steps)
