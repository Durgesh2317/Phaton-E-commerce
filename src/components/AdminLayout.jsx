// AdminLayout.jsx
import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import DashboardCommon from "./DashboardCommon";

export default function AdminLayout() {
  const location = useLocation();

  const pageTitles = {
    "/admin/dashboard": "Dashboard Overview",
    "/admin/order": "Orders Management",
    "/admin/product": "Product Management",
    "/admin/analytics": "Analytics Overview",
    "/admin/settings": "Settings",
  };

  const title = pageTitles[location.pathname] || "Admin Panel";

  return (
    <DashboardCommon title={title}>
      <Outlet />
    </DashboardCommon>
  );
}
