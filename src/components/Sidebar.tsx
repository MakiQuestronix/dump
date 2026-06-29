<<<<<<< Updated upstream
import { NavLink } from "react-router-dom";
import { useWorkspaceStore } from "../store/workspaceStore";
import { Icon } from "@iconify/react";

import { useState, useEffect } from "react";

//Icons
import ArrowIcon from "../assets/arrow.svg?react";

import profilePic from "../assets/maloi.jpg";

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { fetchWorkspaces } = useWorkspaceStore();
  const menuItems = [
    {
      name: "Dashboard",
      icon: "ic:round-dashboard",
      path: "/Layout/dashboard",
    },
    { name: "Workspace", icon: "mdi:house-city", path: "/Layout/workspace" },
    {
      name: "Knowledges",
      icon: "ant-design:database-outlined",
      path: "/Layout/knowledges",
    },
    {
      name: "Analytics",
      icon: "hugeicons:analytics-01",
      path: "/Layout/analytics",
    },
  ];

=======
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { NavLink } from "react-router-dom";
import { useWorkspaceStore } from "../store/workspaceStore";
import { useAuthStore } from "../store/AuthStore";
import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";

const menuItems = [
  { name: "Dashboard", icon: HomeIcon, path: "/Layout/dashboard" },
  { name: "Workspace", icon: BriefcaseIcon, path: "/Layout/workspace" },
  { name: "Knowledges", icon: BulbIcon, path: "/Layout/knowledges" },
];

function AppSidebar() {
  const { fetchWorkspaces } = useWorkspaceStore();
  const user = useAuthStore((state) => state.user);
>>>>>>> Stashed changes
  const [arrowPressed, setArrowPressed] = useState(false);

  useEffect(() => {
    fetchWorkspaces();
  }, [fetchWorkspaces]);

  return (
    <Sidebar
      collapsible="none"
      variant="sidebar"
      className="border-r border-borders w-64 h-screen flex flex-col sticky top-0 bg-white!"
    >
      <SidebarHeader className="flex items-center justify-center py-20">
        <h6 className="font-bold text-3xl text-fourth">Ingest IQ</h6>
      </SidebarHeader>

      {/* Nav items */}
      <SidebarContent className="px-4  flex-1 overflow-y-auto">
        <SidebarMenu>
          {menuItems.map((item) => (
<<<<<<< Updated upstream
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-full text-sm my-1 transition-all duration-300 ease-out
                  ${
                    isActive
                      ? "bg-second text-fourth scale-105 shadow-lg"
                      : "text-textColor hover:bg-second/20 hover:translate-x-1"
                  }
                `
              }
            >
              {({ isActive }) => (
                <>
                  <Icon icon={item.icon} className={`size-5 text-fourth`} />
                  <span className="font-medium text-textColor">
                    {item.name}
                  </span>
                </>
              )}
            </NavLink>
=======
            <SidebarMenuItem key={item.name}>
              <NavLink to={item.path}>
                {({ isActive }) => (
                  <SidebarMenuButton
                    isActive={isActive}
                    className={`flex items-center gap-6 px-4 py-5 rounded-full my-2 transition-all duration-300
                      ${
                        isActive
                          ? "bg-second! text-fourth! scale-105 shadow-lg"
                          : "text-textColor hover:bg-second/20! hover:translate-x-1"
                      }`}
                  >
                    <item.icon className="size-8 text-fourth" />
                    <span className="font-semibold text-md">{item.name}</span>
                  </SidebarMenuButton>
                )}
              </NavLink>
            </SidebarMenuItem>
>>>>>>> Stashed changes
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="mx-4 mb-4 p-2 border border-[#e0e0e0] rounded-md shadow">
        <div className="flex items-center justify-between">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user?.avatar} alt={user?.email} />
            <AvatarFallback>
              {user?.email?.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 mx-2 overflow-hidden">
            <p className="text-sm font-semibold truncate">{user?.email}</p>
          </div>
          <ArrowIcon
            onClick={() => setArrowPressed(!arrowPressed)}
            className={`size-4 transition-transform cursor-pointer ${arrowPressed ? "rotate-180" : ""}`}
          />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

export default AppSidebar;
