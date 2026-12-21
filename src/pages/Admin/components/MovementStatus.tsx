import type { Movement } from "../../../types/MovementTypes";
import "./MovementStatus.css";

type MovementStatusProps = {
  status: Movement["movementStatus"];
};

const STATUS_LABELS: Record<Movement["movementStatus"], string> = {
  "": "Not Set",
  draft: "Draft",
  "needs-review": "Needs Review",
  published: "Published",
};

export default function MovementStatus({ status }: MovementStatusProps) {
  return (
    <span className={`movement-status movement-status--${status || "unset"}`}>
      <span className="movement-status__dot" aria-hidden="true" />
      {STATUS_LABELS[status]}
    </span>
  );
}