import DashboardSidebar from "./DashboardSidebar";

export const metadata = {
  title: "Kamrul Hasan Dashboard",
};

export default function DashboardLayout({ children }) {
  return (
    <div className="drawer drawer-open">
      <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content">
        <div className="p-4">{children}</div>
      </div>

      <DashboardSidebar />
    </div>
  );
}
