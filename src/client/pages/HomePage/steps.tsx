import { memo } from 'react'
import { useTranslation } from 'react-i18next'
import { Header, Icon, Grid } from 'semantic-ui-react'

const Steps = () => {
  const { t } = useTranslation('homePage.steps')

  return (
    <Grid columns="3" stackable divided padded>
      <Grid.Column>
        <Header as="h4">
          <div style={{ marginBottom: '8px' }}>
            <span style={{ marginRight: '8px' }}>{t('browse.title')}</span>
            <Icon name="search" color="red" />
          </div>
          <Header.Subheader>{t('browse.description')}</Header.Subheader>
        </Header>
      </Grid.Column>
      <Grid.Column>
        <Header as="h4">
          <div style={{ marginBottom: '8px' }}>
            <span style={{ marginRight: '8px' }}>{t('answer.title')}</span>
            <Icon name="checkmark" color="red" />
          </div>
          <Header.Subheader>{t('answer.description')}</Header.Subheader>
        </Header>
      </Grid.Column>
      <Grid.Column>
        <Header as="h4">
          <div style={{ marginBottom: '8px' }}>
            <span style={{ marginRight: '8px' }}>{t('create.title')}</span>
            <Icon name="write" color="red" />
          </div>
          <Header.Subheader>{t('create.description')}</Header.Subheader>
        </Header>
      </Grid.Column>
    </Grid>
  )
}

export default memo(Steps)
