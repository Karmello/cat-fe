import { MouseEvent } from 'react'

import AppDivider from '../../AppDivider/app-divider'
import AppHeader from '../../AppHeader/app-header'

type Props = {
  text: string
}

const Header = ({ text }: Props) => {
  const onClick = (e: MouseEvent<HTMLSpanElement>) => {
    e.currentTarget.parentNode.parentNode.parentNode.children[0].scrollIntoView({
      behavior: 'smooth',
    })
  }

  return (
    <>
      <AppHeader dataTestId="app-list-header" text={text} onClick={onClick} />
      <AppDivider border size="small" />
      <AppDivider />
    </>
  )
}

export default Header
