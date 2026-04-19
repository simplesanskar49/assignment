import { Card, Typography } from "antd";
import type { StoreItem } from "../../types";
import { tokens } from "../../styles/tokens";

interface ProductCardProps {
  item: StoreItem;
  onClick: () => void;
}

const ProductCard = ({ item, onClick }: ProductCardProps) => (
  <Card
    hoverable
    onClick={onClick}
    role="button"
    aria-label={`${item.name}, $${item.price}`}
    cover={
      <div
        style={{
          background: tokens.color.imageBackground,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1rem",
          height: 200,
          overflow: "hidden",
        }}
      >
        <img
          src={item.imageUrl}
          alt={item.name}
          style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
        />
      </div>
    }
    bodyStyle={{ padding: "0.75rem 1rem" }}
    style={{ borderRadius: tokens.borderRadius.md, overflow: "hidden" }}
  >
    <Typography.Text strong style={{ display: "block", fontSize: "0.875rem", marginBottom: "0.25rem" }}>
      {item.name}
    </Typography.Text>
    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
      <Typography.Text delete type="secondary" style={{ fontSize: "0.8125rem" }}>
        ${item.originalPrice}
      </Typography.Text>
      <Typography.Text strong style={{ fontSize: "0.875rem", color: tokens.color.primary }}>
        ${item.price}
      </Typography.Text>
    </div>
    <Typography.Text type="secondary" style={{ fontSize: "0.75rem" }}>
      {item.vendor}
    </Typography.Text>
  </Card>
);

export default ProductCard;
