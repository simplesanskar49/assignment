import { Form, Input, Select, InputNumber } from "antd";
import type { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  name: string;
  required?: boolean;
  children?: ReactNode;
  type?: "input" | "textarea" | "select" | "number";
  placeholder?: string;
  options?: { label: string; value: string }[];
  rules?: object[];
}

const FormField = ({
  label,
  name,
  required,
  children,
  type = "input",
  placeholder,
  options = [],
  rules,
}: FormFieldProps) => {
  const defaultRules = required ? [{ required: true, message: `${label} is required` }] : [];

  const renderControl = () => {
    if (children) return children;
    switch (type) {
      case "textarea":
        return <Input.TextArea rows={4} placeholder={placeholder} />;
      case "select":
        return (
          <Select
            placeholder={placeholder}
            options={options.map((opt) => ({ label: opt.label, value: opt.value }))}
          />
        );
      case "number":
        return (
          <InputNumber
            placeholder={placeholder}
            style={{ width: "100%" }}
            prefix="$"
            min={0}
          />
        );
      default:
        return <Input placeholder={placeholder} />;
    }
  };

  return (
    <Form.Item
      label={label}
      name={name}
      rules={rules ?? defaultRules}
      labelCol={{ span: 24 }}
      wrapperCol={{ span: 24 }}
      style={{ marginBottom: "1rem" }}
    >
      {renderControl()}
    </Form.Item>
  );
};

export default FormField;
