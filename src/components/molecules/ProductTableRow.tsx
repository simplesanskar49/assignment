import { Avatar, Dropdown, Typography, Checkbox } from "antd";
import { MoreOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import type { Product } from "../../types";
import StatusBadge from "../atoms/StatusBadge";
import { tokens } from "../../styles/tokens";

interface ProductTableRowProps {
  product: Product;
}

const rowMenuItems: MenuProps["items"] = [
  { key: "edit", label: "Edit" },
  { key: "deactivate", label: "Deactivate" },
  { key: "delete", label: "Delete", danger: true },
];

const ProductTableRow = ({ product }: ProductTableRowProps) => (
  <div
    role="row"
    aria-label={`${product.name}, $${product.price}`}
    style={{
      display: "flex",
      alignItems: "center",
      gap: "1rem",
      padding: "0.875rem 1rem",
      borderBottom: `1px solid ${tokens.color.border}`,
      background: tokens.color.white,
    }}
  >
    {/* Checkbox */}
    <Checkbox aria-label="Select row" />

    {/* Thumbnail */}
    <Avatar
      src={product.imageUrl}
      shape="square"
      size={48}
      style={{ borderRadius: tokens.borderRadius.sm, flexShrink: 0 }}
    />

    {/* Name + Price */}
    <div style={{ flex: 1, minWidth: 120 }}>
      <Typography.Text strong style={{ display: "block", fontSize: "0.875rem" }}>
        {product.name}
      </Typography.Text>
      <Typography.Text style={{ fontSize: "0.8125rem", color: tokens.color.textSecondary }}>
        ${product.price.toFixed(2)}
      </Typography.Text>
    </div>

    {/* Product ID */}
    <div style={{ flex: 1, minWidth: 100 }}>
      <Typography.Text type="secondary" style={{ fontSize: "0.6875rem", display: "block" }}>
        Product ID
      </Typography.Text>
      <Typography.Text style={{ fontSize: "0.8125rem" }}>{product.id}</Typography.Text>
    </div>

    {/* Status */}
    <div style={{ width: 80, flexShrink: 0 }}>
      <StatusBadge status={product.status} />
    </div>

    {/* Actions menu */}
    <Dropdown menu={{ items: rowMenuItems }} trigger={["click"]} placement="bottomRight">
      <button
        aria-label="Row actions"
        style={{
          width: 32,
          height: 32,
          borderRadius: "0.5rem",
          border: `1px solid ${tokens.color.border}`,
          background: tokens.color.white,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <MoreOutlined style={{ fontSize: "1rem", color: tokens.color.textPrimary, transform: "rotate(90deg)" }} />
      </button>
    </Dropdown>
  </div>
);

export default ProductTableRow;
