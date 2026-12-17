import { Link } from "react-router-dom"
import type { LucideIcon } from "lucide-react";
import "./AdminNavigationCard.css"

type AdminNavigationCardProps = {
  title: string
  description: string
  icon: LucideIcon,
  to: string
};

export const AdminNavigationCard = ({ title, description, icon: Icon, to }: AdminNavigationCardProps) => {
  return (
    <Link to={to} className="admin-navigation-card">
      <Icon className="admin-navigation-card__icon" aria-hidden="true" />
      <h3 className="admin-navigation-card__title">{title}</h3>
      <p className="admin-navigation-card__description">{description}</p>
    </Link>
  );
};


