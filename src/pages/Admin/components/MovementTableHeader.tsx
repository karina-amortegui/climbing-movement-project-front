import type { ChangeEventHandler } from "react";
import "./MovementTableHeader.css";

type MovementTableHeaderProps = {
  headerText: string
  onClick?: () => void
  onChange?: ChangeEventHandler<HTMLSelectElement>
}

export default function MovementTableHeader({ headerText, onClick, onChange }: MovementTableHeaderProps) {
  return (
    <th
      className={`movement-table-header${onClick ? " movement-table-header--sortable" : ""}`}
      onClick={onClick}
    >
      {headerText === "Execution" ? (
        <select
          className="movement-table-header__select"
          aria-label="Filter by execution type"
          onChange={onChange}
        >
          <option value="Execution">Execution</option>
          <option value="static">Static</option>
          <option value="dynamic">Dynamic</option>
        </select>
      ) : headerText}
    </th>
  )
}