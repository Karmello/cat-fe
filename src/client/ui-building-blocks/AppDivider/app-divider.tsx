import { Divider } from 'client/semantic-imports'
import { Size } from 'client/utils'

type AppDividerProps = {
  size?: keyof typeof Size
  border?: boolean
}

const AppDivider = (props: AppDividerProps) => {
  const { size = Size.M, border = false } = props

  const hidden = !border

  switch (size) {
    case Size.M:
      return <Divider hidden={hidden} />
    case Size.L:
      return (
        <>
          <Divider section hidden={hidden} />
        </>
      )
    case Size.XL:
      return (
        <>
          <Divider hidden />
          <Divider section hidden={hidden} />
          <Divider hidden />
        </>
      )
  }
}

export default AppDivider
