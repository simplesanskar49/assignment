import { Upload } from "antd";
import { InboxOutlined } from "@ant-design/icons";
import type { UploadProps } from "antd";
import { tokens } from "../../styles/tokens";

interface UploadAreaProps {
  onChange: (dataUrl: string) => void;
  value?: string | null;
}

const UploadArea = ({ onChange, value }: UploadAreaProps) => {
  const uploadProps: UploadProps = {
    accept: "image/*",
    showUploadList: false,
    beforeUpload: (file) => {
      const reader = new FileReader();
      reader.onload = () => onChange(reader.result as string);
      reader.readAsDataURL(file);
      return false;
    },
  };

  return (
    <Upload.Dragger
      {...uploadProps}
      aria-label="Upload product image"
      style={{
        background: tokens.color.surfaceGray,
        border: `1.5px dashed ${tokens.color.border}`,
        borderRadius: tokens.borderRadius.md,
      }}
    >
      {value ? (
        <img
          src={value}
          alt="Preview"
          style={{ maxHeight: 160, objectFit: "contain", borderRadius: tokens.borderRadius.sm }}
        />
      ) : (
        <>
          <p className="ant-upload-drag-icon" style={{ marginBottom: "0.5rem" }}>
            <InboxOutlined style={{ fontSize: "2.25rem", color: tokens.color.accent }} />
          </p>
          <p style={{ margin: "0 0 0.25rem", fontSize: "0.8125rem" }}>
            Drop your Images, or{" "}
            <span style={{ color: tokens.color.accent, fontWeight: 500 }}>Click to Browse</span>
          </p>
          <p style={{ fontSize: "0.6875rem", color: tokens.color.textMuted, margin: 0 }}>
            1600 × 1200 (4:3) recommended, up to 10MB
          </p>
        </>
      )}
    </Upload.Dragger>
  );
};

export default UploadArea;
