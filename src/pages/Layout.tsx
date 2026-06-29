import { Outlet } from "react-router-dom";
import AppSidebar from "../components/Sidebar";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";

function Layout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <SidebarTrigger className="md:hidden" />
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  );
}

export default Layout;
