import type { ReactNode } from "react";
import { Modal, Typography } from "antd";
import { tokens } from "../../styles/tokens";

interface BaseModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  width?: number;
  children: ReactNode;
  footer: ReactNode;
}

/**
 * Shared modal shell.
 * - Header: fixed (does not scroll)
 * - Body: scrollable (max 62vh)
 * - Separator + footer buttons: fixed, separator spans full modal width
 */
const BaseModal = ({
  open,
  onClose,
  title,
  subtitle,
  width = 700,
  children,
  footer,
}: BaseModalProps) => (
  <Modal
    open={open}
    onCancel={onClose}
    footer={null}
    width={width}
    centered
    styles={{ header: { background: tokens.color.white }, body: { background: tokens.color.white } }}
    title={
      <div>
        <Typography.Text strong style={{ fontSize: "1.125rem" }}>
          {title}
        </Typography.Text>
        {subtitle && (
          <Typography.Text
            type="secondary"
            style={{ display: "block", fontSize: "0.8125rem", fontWeight: 400, marginTop: 2 }}
          >
            {subtitle}
          </Typography.Text>
        )}
      </div>
    }
  >
    {/* Scrollable content area */}
    <div
      className="modal-scroll-body"
      style={{
        maxHeight: "62vh",
        overflowY: "auto",
        overflowX: "hidden",
        paddingTop: "0.5rem",
        paddingBottom: "0.25rem",
        background: tokens.color.white,
      }}
    >
      {children}
    </div>

    {/* Full-width separator — negative margins cancel the Modal body's 24px horizontal padding */}
    <div
      style={{
        height: 1,
        background: tokens.color.divider,
        margin: "1rem -24px 0",
      }}
    />

    {/* Footer buttons */}
    <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", paddingTop: "1rem" }}>
      {footer}
    </div>
  </Modal>
);

export default BaseModal;
