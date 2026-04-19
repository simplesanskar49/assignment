import React, { useState } from "react";
import {
  Layout,
  Switch,
  Typography,
  Avatar,
  Divider,
  Button,
  Drawer,
} from "antd";

const { Sider } = Layout;
import {
  UnorderedListOutlined,
  BellOutlined,
  MoonOutlined,
  LogoutOutlined,
  MenuOutlined,
  SendOutlined,
  LeftOutlined,
  RightOutlined,
  UserOutlined,
  AppstoreOutlined,
} from "@ant-design/icons";
import DashboardIconSvg from "../../assets/DashboardIcon.svg";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { tokens } from "../../styles/tokens";

interface SidebarContentProps {
  onNavigate: (path: string) => void;
  collapsed: boolean;
  onCollapse?: () => void;
  showCollapseButton?: boolean;
}

const SIDEBAR_BG = tokens.color.sidebarBg;
const ACTIVE_BG = tokens.color.accentLight;
const ACTIVE_COLOR = tokens.color.accent;
const TEXT_PRIMARY = tokens.color.textPrimary;
const TEXT_SECONDARY = tokens.color.textSecondary;
const TEXT_MUTED = tokens.color.textDisabled;

const NavItem = ({
  icon,
  label,
  active,
  disabled,
  onClick,
  collapsed,
  suffix,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  collapsed?: boolean;
  suffix?: React.ReactNode;
}) => (
  <button
    onClick={disabled ? undefined : onClick}
    title={collapsed ? label : undefined}
    aria-current={active ? "page" : undefined}
    style={{
      display: "flex",
      alignItems: "center",
      gap: "0.625rem",
      width: collapsed ? 44 : "100%",
      padding: collapsed ? "0.625rem 0" : "0.625rem 0.875rem",
      justifyContent: "center",
      borderRadius: tokens.borderRadius.sm,
      background: active ? ACTIVE_BG : "transparent",
      color: active ? ACTIVE_COLOR : disabled ? TEXT_MUTED : TEXT_PRIMARY,
      fontWeight: 600,
      fontSize: "0.875rem",
      border: "none",
      cursor: disabled ? "default" : "pointer",
      transition: "background 0.15s",
      textAlign: "left",
      boxSizing: "border-box",
    }}
  >
    <span style={{ fontSize: "1rem", flexShrink: 0 }}>{icon}</span>
    {!collapsed && (
      <>
        <span style={{ flex: 1 }}>{label}</span>
        {suffix}
      </>
    )}
  </button>
);

const SectionLabel = ({ label }: { label: string }) => (
  <Typography.Text
    style={{
      color: TEXT_MUTED,
      fontSize: "0.6875rem",
      letterSpacing: 1.5,
      fontWeight: 600,
      display: "block",
      padding: "0.75rem 0.875rem 0.25rem",
    }}
  >
    {label}
  </Typography.Text>
);

const SidebarContent = ({
  onNavigate,
  collapsed,
  onCollapse,
  showCollapseButton,
}: SidebarContentProps) => {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      role="navigation"
      aria-label="Main navigation"
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: SIDEBAR_BG,
        overflow: "hidden",
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: collapsed ? "1.25rem 0 1rem" : "1.25rem 0.875rem 1rem",
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "space-between",
          gap: "0.625rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
          <img
            src="/src/assets/ProtocolIcon.svg"
            alt="Birdbox logo"
            style={{ width: 36, height: 36, flexShrink: 0 }}
          />
          {!collapsed && (
            <Typography.Text
              strong
              style={{
                fontSize: "1rem",
                letterSpacing: 1.5,
                color: TEXT_PRIMARY,
              }}
            >
              BIRDBOX
            </Typography.Text>
          )}
        </div>
        {showCollapseButton && !collapsed && (
          <button
            onClick={onCollapse}
            aria-label="Collapse sidebar"
            style={{
              width: 28,
              height: 28,
              borderRadius: tokens.borderRadius.sm,
              background: tokens.color.white,
              border: `1px solid ${tokens.color.border}`,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              color: TEXT_SECONDARY,
            }}
          >
            <LeftOutlined style={{ fontSize: "0.625rem" }} />
          </button>
        )}
        {showCollapseButton && collapsed && (
          <button
            onClick={onCollapse}
            aria-label="Expand sidebar"
            style={{
              width: 28,
              height: 28,
              borderRadius: tokens.borderRadius.sm,
              background: tokens.color.white,
              border: `1px solid ${tokens.color.border}`,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: TEXT_SECONDARY,
            }}
          >
            <RightOutlined style={{ fontSize: "0.625rem" }} />
          </button>
        )}
      </div>

      {/* Nav items */}
      <div
        style={{
          padding: collapsed ? "0" : "0 10px",
          display: "flex",
          flexDirection: "column",
          alignItems: collapsed ? "center" : "stretch",
        }}
      >
        <NavItem
          icon={<img src={DashboardIconSvg} alt="" />}
          label="Dashboard"
          active={currentPath === "/"}
          onClick={() => onNavigate("/")}
          collapsed={collapsed}
        />
      </div>

      {/* ORDER section */}
      {!collapsed && <SectionLabel label="ORDER" />}
      {collapsed && <div style={{ height: 12 }} />}
      <div
        style={{
          padding: collapsed ? "0" : "0 10px",
          display: "flex",
          flexDirection: "column",
          alignItems: collapsed ? "center" : "stretch",
        }}
      >
        <NavItem
          icon={<AppstoreOutlined />}
          label="Product List"
          active={currentPath === "/product-list"}
          onClick={() => onNavigate("/product-list")}
          collapsed={collapsed}
        />
        <NavItem
          icon={<SendOutlined />}
          label="Send Item"
          active={currentPath === "/send-item"}
          onClick={() => onNavigate("/send-item")}
          collapsed={collapsed}
        />
        <NavItem
          icon={<SendOutlined />}
          label="View Item"
          active={currentPath === "/view-item"}
          onClick={() => onNavigate("/view-item")}
          collapsed={collapsed}
        />
        <NavItem
          icon={<UnorderedListOutlined />}
          label="Order List"
          disabled
          collapsed={collapsed}
        />
      </div>

      {/* SYSTEM section */}
      {!collapsed && <SectionLabel label="SYSTEM" />}
      {collapsed && <div style={{ height: 12 }} />}
      <div
        style={{
          padding: collapsed ? "0" : "0 10px",
          display: "flex",
          flexDirection: "column",
          alignItems: collapsed ? "center" : "stretch",
        }}
      >
        <NavItem
          icon={<BellOutlined />}
          label="Notifications"
          collapsed={collapsed}
        />
        <NavItem
          icon={<MoonOutlined />}
          label="Dark Mode"
          collapsed={collapsed}
          suffix={
            <Switch
              size="small"
              checked={darkMode}
              onChange={setDarkMode}
              onClick={(_: boolean, e: React.MouseEvent) => e.stopPropagation()}
            />
          }
        />
      </div>

      <div style={{ flex: 1 }} />

      <Divider
        style={{ borderColor: tokens.color.border, margin: "0.5rem 0" }}
      />

      {/* User profile */}
      <div
        style={{
          padding: collapsed ? "0.75rem 0" : "0.75rem 0.875rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.625rem",
            justifyContent: collapsed ? "center" : "flex-start",
          }}
        >
          <Avatar
            size={36}
            icon={<UserOutlined />}
            style={{ background: tokens.color.accent, flexShrink: 0 }}
          />
          {!collapsed && (
            <div>
              <Typography.Text
                strong
                style={{
                  display: "block",
                  fontSize: "0.8125rem",
                  color: TEXT_PRIMARY,
                }}
              >
                Kevin Smith
              </Typography.Text>
              <Typography.Text
                style={{ fontSize: "0.75rem", color: TEXT_SECONDARY }}
              >
                Designer
              </Typography.Text>
            </div>
          )}
        </div>
        {!collapsed && (
          <Button
            type="text"
            icon={<LogoutOutlined />}
            style={{
              color: TEXT_SECONDARY,
              paddingLeft: 0,
              fontSize: "0.8125rem",
              justifyContent: "flex-start",
            }}
          >
            Log Out
          </Button>
        )}
      </div>
    </div>
  );
};

const Sidebar = () => {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavigate = (path: string) => {
    const validPaths = [
      "/",
      "/product-list",
      "/send-item",
      // "/view-item",
    ] as const;
    type ValidPath = (typeof validPaths)[number];
    if (validPaths.includes(path as ValidPath)) {
      navigate({ to: path as ValidPath });
    }
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile hamburger */}
      <Button
        icon={<MenuOutlined />}
        onClick={() => setMobileOpen(true)}
        className="sidebar-hamburger"
        style={{
          position: "fixed",
          top: 14,
          left: 14,
          zIndex: 1000,
          background: SIDEBAR_BG,
          border: `1px solid ${tokens.color.border}`,
          color: TEXT_PRIMARY,
        }}
      />

      {/* Mobile Drawer */}
      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        placement="left"
        width={240}
        styles={{
          body: { padding: 0, background: SIDEBAR_BG },
          header: { display: "none" },
        }}
        className="sidebar-drawer"
      >
        <SidebarContent onNavigate={handleNavigate} collapsed={false} />
      </Drawer>

      {/* Desktop Sider */}
      <Sider
        className="sidebar-desktop"
        width={240}
        collapsedWidth={64}
        collapsed={collapsed}
        style={{
          background: SIDEBAR_BG,
          height: "100vh",
          position: "sticky",
          top: 0,
          overflow: "auto",
          transition: "width 0.2s",
        }}
      >
        <SidebarContent
          onNavigate={handleNavigate}
          collapsed={collapsed}
          onCollapse={() => setCollapsed((p: boolean) => !p)}
          showCollapseButton
        />
      </Sider>
    </>
  );
};

export default Sidebar;
