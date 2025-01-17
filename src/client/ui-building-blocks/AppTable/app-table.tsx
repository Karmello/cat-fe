import { ReactNode } from 'react'

import {
  Table,
  TableHeader,
  TableHeaderCell,
  TableBody,
  TableRow,
  TableCell,
  TableFooter,
} from 'client/semantic-imports'

import AppParagraph from '../AppParagraph/app-paragraph'
import AppDivider from '../AppDivider/app-divider'

type Props = {
  columns: string[]
  rows: object[]
  mapValue?: (rowData: object, colName: string, i: number) => ReactNode
  Footer?: ReactNode
}

const AppTable = ({
  columns,
  rows,
  mapValue = (rowData, colName) => <>{rowData[colName]}</>,
  Footer = null,
}: Props) => (
  <Table celled>
    <TableHeader>
      <TableRow>
        {columns.map(colName => (
          <TableHeaderCell key={colName}>{colName}</TableHeaderCell>
        ))}
      </TableRow>
    </TableHeader>
    <TableBody>
      {rows.map((row, i) => (
        <TableRow key={i}>
          {columns.map((colName, j) => (
            <TableCell key={`${colName}_${i}_${j}`}>
              {mapValue(row, colName, i)}
            </TableCell>
          ))}
        </TableRow>
      ))}
      {!rows.length ? (
        <TableRow>
          <TableCell colSpan={columns.length}>
            <AppDivider />
            <AppParagraph size="medium" text="Nothing to display" centered />
            <AppDivider />
          </TableCell>
        </TableRow>
      ) : null}
    </TableBody>
    {Footer ? (
      <TableFooter>
        <TableRow>
          <TableHeaderCell colSpan={columns.length}>{Footer}</TableHeaderCell>
        </TableRow>
      </TableFooter>
    ) : null}
  </Table>
)

export default AppTable
