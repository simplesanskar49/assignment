import type { ReactNode } from "react";
import { Layout } from "antd";
import Sidebar from "../organisms/Sidebar";
import { tokens } from "../../styles/tokens";

interface DashboardLayoutProps {
  children: ReactNode;
}

const { Content } = Layout;

const DashboardLayout = ({ children }: DashboardLayoutProps) => (
  <Layout style={{ minHeight: "100vh" }}>
    <Sidebar />
    <Layout>
      <Content
        style={{
          padding: "1.75rem 1.5rem",
          background: tokens.color.surfaceGray,
          minHeight: "100vh",
        }}
      >
        {children}
      </Content>
    </Layout>
  </Layout>
);

export default DashboardLayout;
