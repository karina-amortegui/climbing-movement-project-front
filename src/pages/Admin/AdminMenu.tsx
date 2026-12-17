import { AdminNavigationCard } from "./components/AdminNavigationCard"
import { Plus, List } from "lucide-react";
import "./AdminMenu.css";

const adminNavigationItems = [
  {
    title: "Add Movement",
    description: "Create a new climbing movement.",
    icon: Plus,
    to: "/admin/movements/new"
  },
  {
    title: "Manage Movements",
    description: "Review and manage existing movements.",
    icon: List,
    to: "/admin/movements/view"
  }
];

export default function AdminMenu() {
  return (
    <main className="admin-menu">
      <header className="admin-menu__header">
        <p className="admin-menu__eyebrow">ADMINISTRATION</p>
        <h1>ADMIN DASHBOARD</h1>
        <p className="admin-menu__description">Manage and maintain your climbing movement library.</p>
      </header>

      <div className="admin-menu__grid">
        {adminNavigationItems.map((item) =>
          <AdminNavigationCard
            key={item.to}
            title={item.title}
            description={item.description}
            icon={item.icon}
            to={item.to}
          />
        )}
      </div>
    </main>
  )
}

