import { Typography, Button, Row, Col } from "antd";
import { ShopOutlined } from "@ant-design/icons";
import BaseModal from "../templates/BaseModal";
import { useAppDispatch, useAppSelector } from "../../store";
import {
  closeDetailModal,
  openGiftModal,
  setSelectedColor,
  setSelectedSize,
  setSelectedThumbnail,
} from "../../store/slices/sendItemSlice";
import { tokens } from "../../styles/tokens";

// Full-width pill button used for both color and size selectors
interface OptionButtonProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

const OptionButton = ({ label, selected, onClick }: OptionButtonProps) => (
  <button
    onClick={onClick}
    style={{
      flex: 1,
      padding: "0.5625rem 0",
      borderRadius: tokens.borderRadius.sm,
      border: `1px solid ${selected ? tokens.color.accent : tokens.color.border}`,
      background: tokens.color.inputBackground,
      color: tokens.color.textPrimary,
      fontWeight: 500,
      fontSize: "0.8125rem",
      cursor: "pointer",
      transition: "all 0.15s",
      textAlign: "center",
    }}
  >
    {label}
  </button>
);

const ItemDetailsModal = () => {
  const dispatch = useAppDispatch();
  const {
    isDetailModalOpen,
    selectedItem,
    selectedColor,
    selectedSize,
    selectedThumbnail,
  } = useAppSelector((s) => s.sendItem);

  if (!selectedItem) return null;

  const currentImage =
    selectedItem.thumbnails[selectedThumbnail] ?? selectedItem.imageUrl;

  // Map hex colors to readable labels
  const colorLabels: Record<string, string> = {
    "#F5C518": "Yellow",
    "#E74C3C": "Red",
    "#2C3E50": "Navy",
    "#FFFFFF": "White",
    "#795548": "Brown",
    "#4CAF50": "Green",
    "#1A1A2E": "Dark",
    "#8B6914": "Gold",
  };

  return (
    <BaseModal
      open={isDetailModalOpen}
      onClose={() => dispatch(closeDetailModal())}
      title="Item Details"
      subtitle="Review product information, pricing, and specifications and other details below."
      width={820}
      footer={
        <>
          <Button
            onClick={() => dispatch(closeDetailModal())}
            style={{ minWidth: 80 }}
          >
            ← Back
          </Button>
          <Button
            type="primary"
            onClick={() => dispatch(openGiftModal())}
            style={{
              background: tokens.color.accent,
              borderColor: tokens.color.accent,
              minWidth: 100,
            }}
          >
            Send Item
          </Button>
        </>
      }
    >
      <Row gutter={24} style={{ marginTop: "1rem", alignItems: "stretch" }}>
        {/* Left — images + vendor, fills height of right column */}
        <Col
          xs={24}
          md={10}
          style={{ display: "flex", flexDirection: "column" }}
        >
          {/* Main image — grows to fill available space */}
          <div
            style={{
              flex: 1,
              background: tokens.color.imageBackground,
              borderRadius: tokens.borderRadius.md,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1rem",
              marginBottom: "0.75rem",
              minHeight: 180,
            }}
          >
            <img
              src={currentImage}
              alt={selectedItem.name}
              style={{
                maxHeight: "100%",
                width: "100%",
                objectFit: "contain",
                borderRadius: tokens.borderRadius.sm,
                display: "block",
              }}
            />
          </div>

          {/* Thumbnails — fixed height */}
          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.75rem" }}>
            {selectedItem.thumbnails.map((thumb, idx) => (
              <button
                key={idx}
                onClick={() => dispatch(setSelectedThumbnail(idx))}
                style={{
                  flex: 1,
                  aspectRatio: "1",
                  borderRadius: tokens.borderRadius.sm,
                  border: `2px solid ${idx === selectedThumbnail ? tokens.color.accent : tokens.color.border}`,
                  background: tokens.color.imageBackground,
                  cursor: "pointer",
                  padding: "0.25rem",
                  overflow: "hidden",
                }}
              >
                <img
                  src={thumb}
                  alt={`view-${idx}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </button>
            ))}
          </div>

          {/* Vendor — bordered container */}
          <div
            style={{
              border: `1px solid ${tokens.color.border}`,
              borderRadius: tokens.borderRadius.md,
              padding: "0.625rem 0.875rem",
              display: "flex",
              alignItems: "center",
              gap: "0.625rem",
            }}
          >
            <ShopOutlined
              style={{ fontSize: "1.125rem", color: tokens.color.textSecondary }}
            />
            <div>
              <Typography.Text
                type="secondary"
                style={{ fontSize: "0.6875rem", display: "block" }}
              >
                Vendor Name
              </Typography.Text>
              <Typography.Text strong style={{ fontSize: "0.8125rem" }}>
                {selectedItem.vendor}
              </Typography.Text>
            </div>
          </div>
        </Col>

        {/* Right — details */}
        <Col xs={24} md={14}>
          <Typography.Title level={4} style={{ margin: "0 0 4px" }}>
            {selectedItem.name}
          </Typography.Title>

          <Typography.Text
            strong
            style={{
              fontSize: "1.125rem",
              color: tokens.color.success,
              display: "block",
              marginBottom: "0.75rem",
            }}
          >
            ${selectedItem.price}
          </Typography.Text>

          <Typography.Text strong style={{ display: "block", marginBottom: "0.25rem" }}>
            Description
          </Typography.Text>
          <Typography.Paragraph
            style={{ color: tokens.color.textSecondary, fontSize: "0.8125rem" }}
          >
            {selectedItem.description}
          </Typography.Paragraph>

          {/* Product Options — bordered container */}
          <div
            style={{
              border: `1px solid ${tokens.color.border}`,
              borderRadius: tokens.borderRadius.md,
              padding: "1rem",
              marginBottom: "0.5rem",
            }}
          >
            <Typography.Text
              strong
              style={{ display: "block", fontSize: "0.875rem", marginBottom: "1rem" }}
            >
              Product Options Available
            </Typography.Text>

            {/* Color selector */}
            <Typography.Text
              strong
              style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.8125rem" }}
            >
              Select Colors
            </Typography.Text>
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
              {selectedItem.colors.map((hex) => (
                <OptionButton
                  key={hex}
                  label={colorLabels[hex] ?? hex}
                  selected={selectedColor === hex}
                  onClick={() => dispatch(setSelectedColor(hex))}
                />
              ))}
            </div>

            {/* Size selector */}
            <Typography.Text
              strong
              style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.8125rem" }}
            >
              Select Size
            </Typography.Text>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              {selectedItem.sizes.map((size) => (
                <OptionButton
                  key={size}
                  label={size}
                  selected={selectedSize === size}
                  onClick={() => dispatch(setSelectedSize(size))}
                />
              ))}
            </div>
          </div>
        </Col>
      </Row>
    </BaseModal>
  );
};

export default ItemDetailsModal;
