import { ReactNode } from 'react'

import { Form } from 'client/semantic-imports'

type AppFormProps = {
  children: ReactNode[]
  onSubmit?: () => void
}

const AppForm = (props: AppFormProps) => {
  const { children, onSubmit } = props

  const filteredChildren = children.filter(child => child)

  return (
    <Form onSubmit={onSubmit}>
      {filteredChildren.map((child, i) => {
        const isLast = i === filteredChildren.length - 1

        return <div key={i}>{child}</div>
      })}
    </Form>
  )
}

export default AppForm
