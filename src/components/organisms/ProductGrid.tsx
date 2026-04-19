import { useState } from "react";
import {
  Col,
  Row,
  Typography,
  Checkbox,
  Divider,
  Empty,
  Button,
  Input,
} from "antd";
import { DownOutlined, UpOutlined, SearchOutlined } from "@ant-design/icons";
import { useAppDispatch, useAppSelector } from "../../store";
import {
  setSearchQuery,
  toggleCategoryFilter,
  toggleVendorFilter,
  setPriceRange,
  clearFilters,
  openDetailModal,
} from "../../store/slices/sendItemSlice";
import ProductCard from "../molecules/ProductCard";
import PriceRangeSlider from "../molecules/PriceRangeSlider";
import { STORE_CATEGORIES, STORE_VENDORS, PRICE_RANGE_MAX } from "../../utils";
import { tokens } from "../../styles/tokens";
import { useMemo } from "react";

const COLLAPSED_LIMIT = 4;

import SwapIcon from "../atoms/SwapIcon";

interface CollapsibleFilterSectionProps {
  title: string;
  children: React.ReactNode;
  totalCount: number;
}

const CollapsibleFilterSection = ({
  title,
  children,
  totalCount,
}: CollapsibleFilterSectionProps) => {
  const [expanded, setExpanded] = useState(true);

  return (
    <div>
      {/* Section header */}
      <button
        onClick={() => setExpanded((prev) => !prev)}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          background: "none",
          border: "none",
          padding: 0,
          cursor: "pointer",
          marginBottom: "0.625rem",
        }}
      >
        <Typography.Text
          style={{
            fontSize: "0.75rem",
            color: tokens.color.textSecondary,
            fontWeight: 400,
            letterSpacing: 0.5,
            textTransform: "uppercase",
          }}
        >
          {title}
        </Typography.Text>
        {expanded ? (
          <UpOutlined
            style={{ fontSize: "0.625rem", color: tokens.color.textMuted }}
          />
        ) : (
          <DownOutlined
            style={{ fontSize: "0.625rem", color: tokens.color.textMuted }}
          />
        )}
      </button>

      {/* Items */}
      {expanded && (
        <div
          style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
        >
          {children}
          {totalCount > COLLAPSED_LIMIT && (
            <div
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              {/* 16px checkbox width + 8px gap = matches Ant Design checkbox indent */}
              <span style={{ width: 16, flexShrink: 0 }} />
              <Typography.Text
                style={{ fontSize: "0.8125rem", color: tokens.color.accent }}
              >
                +{totalCount - COLLAPSED_LIMIT} more
              </Typography.Text>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const ProductGrid = () => {
  const dispatch = useAppDispatch();
  const { items, searchQuery, filters } = useAppSelector((s) => s.sendItem);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        !searchQuery ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesVendor =
        filters.vendors.length === 0 || filters.vendors.includes(item.vendor);
      const matchesPrice =
        item.price >= filters.priceRange[0] &&
        item.price <= filters.priceRange[1];
      const matchesCategory =
        filters.categories.length === 0 ||
        filters.categories.includes(item.category);
      return matchesSearch && matchesVendor && matchesPrice && matchesCategory;
    });
  }, [items, searchQuery, filters]);

  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.vendors.length > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < PRICE_RANGE_MAX;

  const visibleCategories = STORE_CATEGORIES.slice(0, COLLAPSED_LIMIT);
  const visibleVendors = STORE_VENDORS.slice(0, COLLAPSED_LIMIT);

  return (
    <div>
      {/* Full-width header bar — above both filters and grid */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          marginBottom: "1.25rem",
          background: tokens.color.white,
          borderRadius: tokens.borderRadius.md,
          padding: "0.75rem 1rem",
          boxShadow: tokens.shadow.card,
        }}
      >
        <Typography.Title level={4} style={{ margin: 0, whiteSpace: "nowrap" }}>
          Send Item
        </Typography.Title>

        <div style={{ flex: 1 }} />

        <Input
          prefix={<SearchOutlined style={{ color: tokens.color.textMuted }} />}
          placeholder="Search Items..."
          value={searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          allowClear
          style={{ borderRadius: "0.5rem", width: 240 }}
        />

        <Button style={{ whiteSpace: "nowrap", flexShrink: 0 }}>
          Sort <SwapIcon />
        </Button>
      </div>

      <Row gutter={24} style={{ flexWrap: "nowrap" }}>
        {/* Filter panel */}
        <Col flex="220px" style={{ flexShrink: 0 }}>
          <div
            style={{
              background: tokens.color.white,
              borderRadius: tokens.borderRadius.md,
              padding: "1.25rem",
              boxShadow: tokens.shadow.card,
              position: "sticky",
              top: 16,
            }}
          >
            {/* Filter header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1rem",
              }}
            >
              <Typography.Text strong style={{ fontSize: "0.875rem" }}>
                Filters
              </Typography.Text>
              <button
                onClick={() => dispatch(clearFilters())}
                style={{
                  fontSize: "0.75rem",
                  color: tokens.color.textPrimary,
                  background: tokens.color.white,
                  border: `1px solid ${tokens.color.border}`,
                  borderRadius: tokens.borderRadius.sm,
                  padding: "0.25rem 0.75rem",
                  cursor: "pointer",
                  fontWeight: 400,
                  lineHeight: 1.5,
                  opacity: hasActiveFilters ? 1 : 0.4,
                }}
              >
                Clear All
              </button>
            </div>

            {/* Categories */}
            <CollapsibleFilterSection
              title="Categories"
              totalCount={STORE_CATEGORIES.length}
            >
              {visibleCategories.map((cat) => (
                <Checkbox
                  key={cat}
                  checked={filters.categories.includes(cat)}
                  onChange={() => dispatch(toggleCategoryFilter(cat))}
                  style={{ fontSize: "0.8125rem", marginLeft: 0 }}
                >
                  {cat}
                </Checkbox>
              ))}
            </CollapsibleFilterSection>

            <Divider style={{ margin: "1rem 0" }} />

            {/* Price range */}
            <div>
              <Typography.Text
                style={{
                  fontSize: "0.75rem",
                  color: tokens.color.textSecondary,
                  fontWeight: 400,
                  letterSpacing: 0.5,
                  textTransform: "uppercase",
                  display: "block",
                  marginBottom: "0.625rem",
                }}
              >
                Price Range
              </Typography.Text>
              <PriceRangeSlider
                value={filters.priceRange}
                max={PRICE_RANGE_MAX}
                onChange={(v) => dispatch(setPriceRange(v))}
              />
            </div>

            <Divider style={{ margin: "1rem 0" }} />

            {/* Vendors */}
            <CollapsibleFilterSection
              title="Vendors"
              totalCount={STORE_VENDORS.length}
            >
              {visibleVendors.map((vendor) => (
                <Checkbox
                  key={vendor}
                  checked={filters.vendors.includes(vendor)}
                  onChange={() => dispatch(toggleVendorFilter(vendor))}
                  style={{ fontSize: "0.8125rem", marginLeft: 0 }}
                >
                  {vendor}
                </Checkbox>
              ))}
            </CollapsibleFilterSection>
          </div>
        </Col>

        {/* Product grid */}
        <Col flex="1" style={{ minWidth: 0 }}>
          {filtered.length === 0 ? (
            <Empty
              description="No items match your filters"
              style={{ marginTop: "3.75rem" }}
            />
          ) : (
            <Row gutter={[16, 16]}>
              {filtered.map((item) => (
                <Col key={item.id} xs={24} sm={12} lg={8} xl={6}>
                  <ProductCard
                    item={item}
                    onClick={() => dispatch(openDetailModal(item))}
                  />
                </Col>
              ))}
            </Row>
          )}
        </Col>
      </Row>
    </div>
  );
};

export default ProductGrid;
