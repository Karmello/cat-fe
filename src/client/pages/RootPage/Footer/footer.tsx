import { memo } from 'react'
import { useTranslation } from 'react-i18next'
import { Segment, Grid, Header } from 'semantic-ui-react'

import { APP_EMAIL } from 'client/utils'

import styles from './footer.module.scss'

const sectionHeight = '300px'
const sectionPadding = '0 15px 0 15px'

const Footer = () => {
  const { t } = useTranslation()

  return (
    <Segment inverted vertical className={styles.footer}>
      <Grid stackable inverted divided columns={1} textAlign="center">
        <Grid.Column width={16} textAlign="center">
          <div style={{ height: sectionHeight, padding: sectionPadding }}>
            <Header inverted dividing>
              <Header.Subheader
                content={t('rootPage.footer.section1.header')}
                style={{ marginBottom: '5px' }}
              />
            </Header>
            <a href={'mailto:' + APP_EMAIL} style={{ wordBreak: 'break-all' }}>
              {APP_EMAIL}
            </a>
          </div>
        </Grid.Column>
      </Grid>
    </Segment>
  )
}

export default memo(Footer)
