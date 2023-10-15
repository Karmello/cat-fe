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
    case Size.S:
      return <Divider hidden={hidden} style={{ margin: '5px 0' }} />

    case Size.M:
      return <Divider hidden={hidden} />

    case Size.L:
      return (
        <>
          <Divider hidden />
          <Divider hidden={hidden} />
          <Divider hidden />
        </>
      )

    case Size.XL:
      return (
        <>
          <Divider hidden />
          <Divider hidden />
          <Divider hidden={hidden} />
          <Divider hidden />
          <Divider hidden />
        </>
      )

    case Size.XXL:
      return (
        <>
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden={hidden} />
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
        </>
      )

    case Size.XXXL:
      return (
        <>
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden={hidden} />
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
          <Divider section hidden />
        </>
      )
  }
}

export default AppDivider
