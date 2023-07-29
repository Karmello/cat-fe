import { memo } from 'react'
import { useTranslation } from 'react-i18next'
import { Header, Icon, Grid } from 'semantic-ui-react'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './steps.module.scss'

const Steps = () => {
  const { t } = useTranslation()

  return (
    <Grid columns="4" stackable divided className={styles.steps}>
      <Grid.Column>
        <Header as="h3">
          <div style={{ marginBottom: '8px' }}>
            <Icon name="search" className={globalStyles.icon} />
            <span style={{ marginLeft: '8px' }}>{t('homePage.steps.browse.title')}</span>
          </div>
          <Header.Subheader>
            <span>{t('homePage.steps.browse.description')}</span>
          </Header.Subheader>
        </Header>
      </Grid.Column>
      <Grid.Column>
        <Header as="h3">
          <div style={{ marginBottom: '8px' }}>
            <Icon name="checkmark" className={globalStyles.icon} />
            <span style={{ marginLeft: '8px' }}>{t('homePage.steps.answer.title')}</span>
          </div>
          <Header.Subheader>
            <span>{t('homePage.steps.answer.description')}</span>
          </Header.Subheader>
        </Header>
      </Grid.Column>
      <Grid.Column>
        <Header as="h3">
          <div style={{ marginBottom: '8px' }}>
            <Icon name="write" className={globalStyles.icon} />
            <span style={{ marginLeft: '8px' }}>{t('homePage.steps.create.title')}</span>
          </div>
          <Header.Subheader>
            <span>{t('homePage.steps.create.description')}</span>
          </Header.Subheader>
        </Header>
      </Grid.Column>
      <Grid.Column>
        <Header as="h3">
          <div style={{ marginBottom: '8px' }}>
            <Icon name="share square" className={globalStyles.icon} />
            <span style={{ marginLeft: '8px' }}>{t('homePage.steps.share.title')}</span>
          </div>
          <Header.Subheader>
            <span>{t('homePage.steps.share.description')}</span>
          </Header.Subheader>
        </Header>
      </Grid.Column>
    </Grid>
  )
}

export default memo(Steps)
