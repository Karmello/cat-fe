import { ReactNode } from 'react'
import { useLocation } from 'react-router'
import { Container } from 'semantic-ui-react'
import qs from 'qs'

import { useAppContext } from 'client/hooks'

import styles from './page-container.module.scss'

type Props = {
  children: ReactNode
}

const PageContainer = ({ children }: Props) => {
  const { pathname, search } = useLocation()

  const { _id: profileId } = qs.parse(search.substring(1))

  const { authUser } = useAppContext()

  const noVerticalCentering =
    pathname === '/browse' ||
    (pathname === '/profile' && authUser._id.toString() === profileId)

  return (
    <Container fluid>
      <div className={styles.pageContainer}>
        <div className={!noVerticalCentering ? styles.verticallyCentered : undefined}>
          {children}
        </div>
      </div>
    </Container>
  )
}

export default PageContainer
