import { memo } from 'react'
import { useTranslation } from 'react-i18next'
import { Header, Icon, Grid } from 'semantic-ui-react'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './steps.module.scss'

const Steps = () => {
  const { t } = useTranslation()

  return (
    <Grid columns="4" stackable divided className={styles.container}>
      <Grid.Column>
        <Header as="h3">
          <div>
            <Icon name="search" className={globalStyles.icon} />
            <span className={styles.title}>{t('homePage.steps.browse.title')}</span>
          </div>
        </Header>
        <Header as="h4">
          <div className={styles.content}>{t('homePage.steps.browse.description')}</div>
        </Header>
      </Grid.Column>
      <Grid.Column>
        <Header as="h3">
          <div>
            <Icon name="checkmark" className={globalStyles.icon} />
            <span className={styles.title}>{t('homePage.steps.answer.title')}</span>
          </div>
        </Header>
        <Header as="h4">
          <div className={styles.content}>{t('homePage.steps.answer.description')}</div>
        </Header>
      </Grid.Column>
      <Grid.Column>
        <Header as="h3">
          <div>
            <Icon name="write" className={globalStyles.icon} />
            <span className={styles.title}>{t('homePage.steps.create.title')}</span>
          </div>
        </Header>
        <Header as="h4">
          <div className={styles.content}>{t('homePage.steps.create.description')}</div>
        </Header>
      </Grid.Column>
      <Grid.Column>
        <Header as="h3">
          <div>
            <Icon name="share square" className={globalStyles.icon} />
            <span className={styles.title}>{t('homePage.steps.share.title')}</span>
          </div>
        </Header>
        <Header as="h4">
          <div className={styles.content}>{t('homePage.steps.share.description')}</div>
        </Header>
      </Grid.Column>
    </Grid>
  )
}

export default memo(Steps)
