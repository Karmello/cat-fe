import { memo } from 'react'
import { useTranslation } from 'react-i18next'
import { Segment, Grid, Header } from 'semantic-ui-react'

import { APP_EMAIL } from 'client/utils'
import logoImage from 'client/assets/logo.png'

const sectionHeight = '300px'

const Footer = () => {
  const { t } = useTranslation()

  return (
    <Segment inverted vertical>
      <Grid stackable inverted divided columns={2}>
        <Grid.Column width={5} textAlign="center">
          <div
            style={{
              height: sectionHeight,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <img
              src={logoImage}
              style={{ maxHeight: '200px', maxWidth: '100%', marginTop: '-25px' }}
            />
          </div>
        </Grid.Column>
        <Grid.Column width={11} textAlign="center">
          <div style={{ height: sectionHeight }}>
            <Header inverted dividing>
              <Header.Subheader content={t('rootPage.footer.section1.header')} />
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
