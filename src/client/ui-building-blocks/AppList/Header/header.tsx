import { MouseEvent } from 'react'

import AppDivider from '../../AppDivider/app-divider'
import AppHeader from '../../AppHeader/app-header'

type Props = {
  title: string
}

const Header = ({ title }: Props) => {
  const onClick = (e: MouseEvent<HTMLSpanElement>) => {
    e.currentTarget.parentNode.parentNode.parentNode.children[0].scrollIntoView({
      behavior: 'smooth',
    })
  }

  return (
    <>
      <AppHeader dataTestId="app-list-header" text={title} onClick={onClick} />
      <AppDivider border size="small" />
      <AppDivider />
    </>
  )
}

export default Header
