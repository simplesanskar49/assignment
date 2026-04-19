import { Slider, Typography } from "antd";
import { tokens } from "../../styles/tokens";

interface PriceRangeSliderProps {
  value: [number, number];
  max: number;
  onChange: (value: [number, number]) => void;
}

const PriceRangeSlider = ({ value, max, onChange }: PriceRangeSliderProps) => (
  <div>
    <Slider
      range
      min={0}
      max={max}
      value={value}
      onChange={(val) => onChange(val as [number, number])}
      tooltip={{ formatter: (v) => `$${v}` }}
      styles={{
        track: { background: tokens.color.sliderAccent },
        handle: { borderColor: tokens.color.sliderAccent },
      }}
    />
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <Typography.Text type="secondary" style={{ fontSize: "0.75rem" }}>
        ${value[0]}
      </Typography.Text>
      <Typography.Text type="secondary" style={{ fontSize: "0.75rem" }}>
        ${value[1]}
      </Typography.Text>
    </div>
  </div>
);

export default PriceRangeSlider;
