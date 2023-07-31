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
        <Header
          className={styles.title}
          as="h3"
          content={t('homePage.steps.browse.title')}
          icon={<Icon name="search" className={globalStyles.icon} />}
        />
        <Header
          as="h4"
          className={styles.content}
          content={t('homePage.steps.browse.description')}
        />
      </Grid.Column>
      <Grid.Column>
        <Header
          className={styles.title}
          as="h3"
          content={t('homePage.steps.answer.title')}
          icon={<Icon name="checkmark" className={globalStyles.icon} />}
        />
        <Header
          as="h4"
          className={styles.content}
          content={t('homePage.steps.answer.description')}
        />
      </Grid.Column>
      <Grid.Column>
        <Header
          className={styles.title}
          as="h3"
          content={t('homePage.steps.create.title')}
          icon={<Icon name="write" className={globalStyles.icon} />}
        />
        <Header
          as="h4"
          className={styles.content}
          content={t('homePage.steps.create.description')}
        />
      </Grid.Column>
      <Grid.Column>
        <Header
          className={styles.title}
          as="h3"
          content={t('homePage.steps.share.title')}
          icon={<Icon name="share square" className={globalStyles.icon} />}
        />
        <Header
          as="h4"
          className={styles.content}
          content={t('homePage.steps.share.description')}
        />
      </Grid.Column>
    </Grid>
  )
}

export default memo(Steps)
