import { FlexContainer, Select } from '@karmello/ui-bb'

const OPTIONS = [
  { value: 'popular', text: 'Most popular' },
  { value: 'top', text: 'Top scores' },
]

type Props = {
  value: 'top' | 'popular'
  onChange: (value: string) => void
}

export const ResultsTypeSelect = ({ value, onChange }: Props) => {
  return (
    <FlexContainer style={{ justifyContent: 'flex-end' }} verticalOnMobile>
      <Select options={OPTIONS} value={value} onChange={onChange} width="100%" />
    </FlexContainer>
  )
}
