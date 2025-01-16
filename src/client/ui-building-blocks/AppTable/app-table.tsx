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

type Props = {
  columns: string[]
  rows: object[]
  mapValue?: (rowData: object, colName: string, cellValue: unknown) => ReactNode
  Footer?: ReactNode
}

const AppTable = ({
  columns,
  rows,
  mapValue = (rowData, colName, cellValue) => <>{cellValue}</>,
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
          {columns.map((colName, i) => (
            <TableCell key={`${colName}_${i}`}>
              {mapValue(row, colName, row[colName])}
            </TableCell>
          ))}
        </TableRow>
      ))}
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
