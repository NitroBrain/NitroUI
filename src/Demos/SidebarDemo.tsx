import React from "react";
import Sidebar from "../components/Sidebar/Sidebar";
import { Activity, BarChart2, Bell, Bookmark, Calendar, CheckSquare, FileText, Folder, Home, MessageCircle, MessageSquare, Settings, Shield, Sliders, User, Users } from "lucide-react";
import Navbar from "../components/Navbar/Navbar";

const SidebarDemo: React.FC = () => {
  return (
    <div className="p-1 bg-white min-h-screen flex">
      <Sidebar
        variant="success"
        sections={[
          {
            title: "FAVORITES",
            items: [
              { id: "dashboard", label: "Dashboard", icon: Home },
              { id: "bookmarks", label: "Bookmarks", icon: Bookmark },
              {
                id: "reports",
                label: "Reports",
                icon: BarChart2,
                children: [
                  { id: "monthly", label: "Monthly" },
                  { id: "annual", label: "Annual" },
                  { id: "weekly", label: "Weekly" },
                ],
              },
              { id: "messages", label: "Messages", icon: MessageCircle, badge: 3 },
              { id: "notifications", label: "Notifications", icon: Bell, badge: 7 },
            ],
          },
          {
            title: "APPLICATION",
            items: [
              { id: "projects", label: "Projects", icon: Folder },
              { id: "performance", label: "Performance", icon: Activity },
              { id: "settings", label: "Settings", icon: Settings },
              {
                id: "team",
                label: "Team",
                icon: Users,
                children: [
                  { id: "members", label: "Members" },
                  { id: "roles", label: "Roles" },
                  { id: "permissions", label: "Permissions" },
                ],
              },
              { id: "calendar", label: "Calendar", icon: Calendar, badge: 2 },
            ],
          },
          {
            title: "TOOLS",
            items: [
              { id: "analytics", label: "Analytics", icon: Activity },
              { id: "tasks", label: "Tasks", icon: CheckSquare },
              {
                id: "files",
                label: "Files",
                icon: FileText,
                children: [
                  { id: "inbox", label: "Inbox" },
                  { id: "archive", label: "Archive" },
                  { id: "shared", label: "Shared" },
                ],
              },
              { id: "chat", label: "Chat", icon: MessageSquare, badge: 5 },
            ],
          },
          {
            title: "SETTINGS",
            items: [
              { id: "profile", label: "Profile", icon: User },
              { id: "security", label: "Security", icon: Shield },
              { id: "notifications-settings", label: "Notifications", icon: Bell },
              {
                id: "preferences",
                label: "Preferences",
                icon: Sliders,
                children: [
                  { id: "theme", label: "Theme" },
                  { id: "language", label: "Language" },
                  { id: "accessibility", label: "Accessibility" },
                ],
              },
            ],
          },
        ]}
        onItemSelect={(id) => console.log("select:", id)}
        logo={<span className="font-bold text-xl text-green-600">Bro UI</span>}
      />
      <div className="flex-1 px-2">
        <Navbar
          variant="text"
          search
          userMenu={<img src="/user.jpg" alt="User" className="w-8 h-8 rounded-full" />}
        />
      </div>
    </div>
  );
};

export default SidebarDemo;
