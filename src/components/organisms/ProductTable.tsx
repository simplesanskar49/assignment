import { Button, Pagination, Select, Empty, Typography, Space } from "antd";
import {
  PlusOutlined,
  FilterOutlined,
  CustomerServiceOutlined,
  CheckOutlined,
} from "@ant-design/icons";
import SwapIcon from "../atoms/SwapIcon";
import { useAppDispatch, useAppSelector } from "../../store";
import {
  setActiveTab,
  setSearchQuery,
  setSelectedCategory,
  openAddModal,
} from "../../store/slices/productSlice";
import type { ProductTab } from "../../types";
import TabPill from "../atoms/TabPill";
import SearchBar from "../molecules/SearchBar";
import ProductTableRow from "../molecules/ProductTableRow";
import { tokens } from "../../styles/tokens";
import { PRODUCT_CATEGORIES } from "../../utils";
import { useMemo, useState } from "react";

const TABS: ProductTab[] = ["All", "Active", "Inactive"];

interface ProductTableProps {
  tableHeight?: number;
}

const ProductTable = ({ tableHeight = 560 }: ProductTableProps) => {
  const dispatch = useAppDispatch();
  const { products, activeTab, searchQuery, selectedCategory } = useAppSelector(
    (s) => s.products,
  );
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesTab = activeTab === "All" || p.status === activeTab;
      const matchesSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.id.includes(searchQuery);
      const matchesCategory =
        selectedCategory === "All Categories" ||
        p.category === selectedCategory;
      return matchesTab && matchesSearch && matchesCategory;
    });
  }, [products, activeTab, searchQuery, selectedCategory]);

  const tabCounts = useMemo(
    () => ({
      All: products.length,
      Active: products.filter((p) => p.status === "Active").length,
      Inactive: products.filter((p) => p.status === "Inactive").length,
    }),
    [products],
  );

  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div aria-label="Product list">
      {/* Title row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "0.5rem",
        }}
      >
        <Typography.Title level={4} style={{ margin: 0 }}>
          Product List
        </Typography.Title>
        <Select
          value={selectedCategory}
          onChange={(v) => dispatch(setSelectedCategory(v))}
          style={{ width: 160 }}
          options={[
            { label: "All Categories", value: "All Categories" },
            ...PRODUCT_CATEGORIES.map((c) => ({ label: c, value: c })),
          ]}
        />
      </div>

      {/* Tabs — directly below title, outside container */}
      <div
        role="tablist"
        aria-label="Product filter tabs"
        style={{
          display: "inline-flex",
          background: tokens.color.tabBackground,
          borderRadius: tokens.borderRadius.md,
          padding: "0.25rem",
          marginBottom: "0.75rem",
        }}
      >
        {TABS.map((tab) => (
          <TabPill
            key={tab}
            label={tab}
            count={tabCounts[tab]}
            active={activeTab === tab}
            onClick={() => {
              dispatch(setActiveTab(tab));
              setPage(1);
            }}
          />
        ))}
      </div>

      {/* White container */}
      <div
        style={{
          background: tokens.color.white,
          borderRadius: tokens.borderRadius.md,
          boxShadow: tokens.shadow.card,
          overflow: "hidden",
        }}
      >
        {/* Toolbar inside container */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0.75rem 1rem",
            borderBottom: `1px solid ${tokens.color.border}`,
            flexWrap: "wrap",
            gap: "0.5rem",
          }}
        >
          {/* Left: search + filter + bulk action */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <SearchBar
              placeholder="Search Product..."
              value={searchQuery}
              onChange={(v) => {
                dispatch(setSearchQuery(v));
                setPage(1);
              }}
            />
            <Button icon={<FilterOutlined />} />
            <Button icon={<CheckOutlined />}>Bulk Action</Button>
          </div>

          {/* Right: sort + support + add product */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Button>
              Sort <SwapIcon />
            </Button>
            <Button icon={<CustomerServiceOutlined />}>Support</Button>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => dispatch(openAddModal())}
              style={{
                background: tokens.color.accent,
                borderColor: tokens.color.accent,
              }}
            >
              Add Product
            </Button>
          </div>
        </div>

        {/* Rows */}
        <div role="table" style={{ overflowY: "auto", height: tableHeight }}>
          {paged.length === 0 ? (
            <Empty description="No products found" style={{ padding: "3rem" }} />
          ) : (
            paged.map((product) => (
              <ProductTableRow key={product.id} product={product} />
            ))
          )}
        </div>

        {/* Pagination row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0.75rem 1rem",
            borderTop: `1px solid ${tokens.color.border}`,
            flexWrap: "wrap",
            gap: "0.5rem",
          }}
        >
          <Pagination
            current={page}
            pageSize={pageSize}
            total={filtered.length}
            onChange={setPage}
            showSizeChanger={false}
            size="small"
          />
          <Space size={16} align="center">
            <Typography.Text
              style={{ fontSize: "0.8125rem", color: tokens.color.textPrimary }}
            >
              Total {filtered.length} Products
            </Typography.Text>
            <Select
              size="small"
              value={pageSize}
              onChange={(val) => {
                setPageSize(val);
                setPage(1);
              }}
              options={[10, 20, 50].map((n) => ({
                label: `${n} / page`,
                value: n,
              }))}
              style={{ width: 110 }}
            />
          </Space>
        </div>
      </div>

      {/* Page footer */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: "1.5rem",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}
      >
        <Typography.Text
          style={{ fontSize: "0.75rem", color: tokens.color.textMuted }}
        >
          ©2025 SarahSMS. All Rights Reserved.{" "}
          <a href="#" style={{ color: tokens.color.accent }}>
            Privacy Policy
          </a>
          {" | "}Version:{" "}
          <span style={{ color: tokens.color.accent }}>2.0.1</span>
        </Typography.Text>
        <Select
          size="small"
          defaultValue="en"
          style={{ width: 120, fontSize: "0.75rem" }}
          options={[
            {
              value: "en",
              label: (
                <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                  🇺🇸 English
                </span>
              ),
            },
            {
              value: "fr",
              label: (
                <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                  🇫🇷 French
                </span>
              ),
            },
            {
              value: "de",
              label: (
                <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                  🇩🇪 German
                </span>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
};

export default ProductTable;
