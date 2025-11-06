import React from 'react';
import styled from 'styled-components';

interface Column<T> {
  header: string;
  accessor: keyof T | ((row: T) => React.ReactNode);
  width?: string;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  onRowClick?: (row: T) => void;
}

export function Table<T extends { id: number }>({ columns, data, onRowClick }: TableProps<T>) {
  const getCellValue = (row: T, column: Column<T>) => {
    if (typeof column.accessor === 'function') {
      return column.accessor(row);
    }
    return row[column.accessor] as any;
  };

  return (
    <TableContainer>
      <StyledTable>
        <thead>
          <TableRow>
            {columns.map((column, index) => (
              <TableHeader key={index} width={column.width}>
                {column.header}
              </TableHeader>
            ))}
          </TableRow>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length}>
                <EmptyMessage>No data available</EmptyMessage>
              </TableCell>
            </TableRow>
          ) : (
            data.map((row) => (
              <TableRow
                key={row.id}
                clickable={!!onRowClick}
                onClick={() => onRowClick?.(row)}
              >
                {columns.map((column, index) => (
                  <TableCell key={index} width={column.width}>
                    {getCellValue(row, column)}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </tbody>
      </StyledTable>
    </TableContainer>
  );
}

const TableContainer = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableRow = styled.tr<{ clickable?: boolean }>`
  border-bottom: 1px solid #e5e7eb;
  
  ${props => props.clickable && `
    cursor: pointer;
    &:hover {
      background-color: #f9fafb;
    }
  `}

  &:last-child {
    border-bottom: none;
  }
`;

const TableHeader = styled.th<{ width?: string }>`
  text-align: left;
  padding: 16px;
  font-weight: 600;
  font-size: 14px;
  color: #374151;
  background-color: #f9fafb;
  ${props => props.width && `width: ${props.width};`}
`;

const TableCell = styled.td<{ width?: string }>`
  padding: 16px;
  font-size: 14px;
  color: #6b7280;
  ${props => props.width && `width: ${props.width};`}
`;

const EmptyMessage = styled.div`
  text-align: center;
  padding: 32px;
  color: #9ca3af;
`;

