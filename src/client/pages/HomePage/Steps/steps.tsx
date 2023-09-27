import { memo } from 'react'
import { useTranslation } from 'react-i18next'
import { Header, Icon, Grid } from 'client/semantic-imports'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './steps.module.scss'

const Steps = () => {
  const { t } = useTranslation()

  return (
    <Grid columns="4" stackable className={styles.container}>
      <Grid.Column>
        <Header
          className={styles.title}
          as="h4"
          content={t('homePage.steps.browse.title')}
          icon={<Icon name="search" className={globalStyles.icon} />}
        />
        <p className={styles.content}>{t('homePage.steps.browse.description')}</p>
      </Grid.Column>
      <Grid.Column>
        <Header
          className={styles.title}
          as="h4"
          content={t('homePage.steps.answer.title')}
          icon={<Icon name="checkmark" className={globalStyles.icon} />}
        />
        <p className={styles.content}>{t('homePage.steps.answer.description')}</p>
      </Grid.Column>
      <Grid.Column>
        <Header
          className={styles.title}
          as="h4"
          content={t('homePage.steps.create.title')}
          icon={<Icon name="write" className={globalStyles.icon} />}
        />
        <p className={styles.content}>{t('homePage.steps.create.description')}</p>
      </Grid.Column>
      <Grid.Column>
        <Header
          className={styles.title}
          as="h4"
          content={t('homePage.steps.share.title')}
          icon={<Icon name="share square" className={globalStyles.icon} />}
        />
        <p className={styles.content}>{t('homePage.steps.share.description')}</p>
      </Grid.Column>
    </Grid>
  )
}

export default memo(Steps)
