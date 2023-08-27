import { ReactNode, useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import {
  Segment,
  Divider,
  Header,
  Icon,
  SemanticICONS,
  SemanticCOLORS,
} from 'semantic-ui-react'

import { PageKey, FormName } from 'client/utils'
import { ContextMenu } from 'client/ui-building-blocks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './section-container.module.scss'

type Props = {
  name: PageKey | FormName
  noTopSpacing?: boolean
  noBottomSpacing?: boolean
  contextMenuItems?: {
    label: string
    icon?: {
      name: SemanticICONS
      color: SemanticCOLORS
    }
    onClick: () => void
    hide?: boolean
  }[]
  children: ReactNode
}

const SectionContainer = ({
  name,
  noTopSpacing,
  noBottomSpacing,
  contextMenuItems,
  children,
}: Props) => {
  const { t } = useTranslation()

  const PAGE_SECTIONS_CONFIG = useMemo(() => {
    return {
      [PageKey.HomePage]: {
        iconName: 'handshake outline',
        header: t('homePage.header'),
      },
      [PageKey.BrowseQuestionsPage]: {
        iconName: 'search',
        header: t('browseQuestionsPage.header'),
        expanded: true,
        minHeight: 'auto',
      },
      [PageKey.CreateQuestionPage]: {
        iconName: 'write',
        header: t('createQuestionPage.header'),
      },
      [PageKey.ProfilePage]: {
        iconName: 'user',
        header: t('profilePage.header'),
        minHeight: 'auto',
      },
      [PageKey.SettingsPage]: {
        iconName: 'settings',
        header: t('settingsPage.header'),
      },
      [FormName.AuthenticationForm]: {
        iconName: 'user circle',
        header: t('authPage.login.header'),
      },
      [FormName.RegistrationForm]: {
        iconName: 'user plus',
        header: t('authPage.register.header'),
      },
      [FormName.RecoverPasswordForm]: {
        iconName: 'unlock',
        header: t('authPage.recover.header'),
      },
    }
  }, [t])

  const [isExpanded, setIsExpanded] = useState<boolean>(
    PAGE_SECTIONS_CONFIG[name].expanded
  )

  const { iconName, header, minHeight } = PAGE_SECTIONS_CONFIG[name]
  const expandable = PAGE_SECTIONS_CONFIG[name].expanded !== undefined

  const toggleExpansion = () => {
    PAGE_SECTIONS_CONFIG[name].expanded = !isExpanded
    setIsExpanded(!isExpanded)
  }

  return (
    <Segment
      raised
      className={styles.container}
      style={{ minHeight: minHeight || 'initial !important' }}
    >
      <Segment
        className={
          !expandable || isExpanded ? styles.headerSectionExpanded : styles.headerSection
        }
        attached="top"
      >
        <div className={styles.headerSectionContent}>
          <span>
            <Icon name={iconName} className={globalStyles.icon} />
          </span>
          <span
            style={{ cursor: expandable ? 'pointer' : undefined }}
            onClick={expandable ? toggleExpansion : undefined}
          >
            <Header as="h4" className={globalStyles.text}>
              <span>{header}</span>
              {expandable && (
                <span>
                  <Icon
                    className={styles.expandIcon}
                    name={isExpanded ? 'angle up' : 'angle down'}
                  />
                </span>
              )}
            </Header>
          </span>
          <span>
            {contextMenuItems && (
              <ContextMenu items={contextMenuItems} pointing="top right" />
            )}
          </span>
        </div>
      </Segment>
      <div
        style={
          expandable && !isExpanded
            ? { visibility: 'hidden', height: '0px' }
            : { visibility: 'visible', height: 'initial' }
        }
      >
        <Segment className={styles.contentSection} attached="bottom" padded>
          {!noTopSpacing && <Divider hidden />}
          {children}
          {!noBottomSpacing && <Divider hidden section />}
        </Segment>
      </div>
    </Segment>
  )
}

export default SectionContainer
