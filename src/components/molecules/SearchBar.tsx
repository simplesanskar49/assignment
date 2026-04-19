import { Input } from "antd";
import { SearchOutlined, FilterOutlined } from "@ant-design/icons";
import { tokens } from "../../styles/tokens";

interface SearchBarProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  showFilterIcon?: boolean;
}

const SearchBar = ({ placeholder = "Search...", value, onChange, showFilterIcon }: SearchBarProps) => (
  <Input
    prefix={<SearchOutlined style={{ color: tokens.color.textMuted }} />}
    suffix={showFilterIcon ? <FilterOutlined style={{ color: tokens.color.textMuted, cursor: "pointer" }} /> : null}
    placeholder={placeholder}
    aria-label={placeholder}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    style={{ borderRadius: "0.5rem", width: 200 }}
    allowClear
  />
);

export default SearchBar;
