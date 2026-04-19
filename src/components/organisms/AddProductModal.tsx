import { Form, Input, Select, Row, Col, Button, InputNumber } from "antd";
import { useAppDispatch, useAppSelector } from "../../store";
import {
  closeAddModal,
  updateAddProductForm,
  submitAddProduct,
} from "../../store/slices/productSlice";
import UploadArea from "../atoms/UploadArea";
import { PRODUCT_CATEGORIES } from "../../utils";
import { tokens } from "../../styles/tokens";
import BaseModal from "../templates/BaseModal";

const { TextArea } = Input;

const AddProductModal = () => {
  const dispatch = useAppDispatch();
  const { isAddModalOpen, addProductForm } = useAppSelector((s) => s.products);
  const [form] = Form.useForm();

  const handleFinish = () => {
    dispatch(submitAddProduct());
    form.resetFields();
  };

  const handleClose = () => {
    dispatch(closeAddModal());
    form.resetFields();
  };

  return (
    <BaseModal
      open={isAddModalOpen}
      onClose={handleClose}
      title="Add Product"
      subtitle="Provide product details, images, and pricing to make your product available on the platform."
      width={780}
      footer={
        <>
          <Button onClick={handleClose}>Cancel</Button>
          <Button
            type="primary"
            onClick={() => form.submit()}
            style={{ background: tokens.color.accent, borderColor: tokens.color.accent }}
          >
            Add Product
          </Button>
        </>
      }
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        onValuesChange={(changed) => dispatch(updateAddProductForm(changed))}
        requiredMark={(label, { required }) => (
          <span>
            {label}
            {required && <span style={{ color: "#ff4d4f", marginLeft: "0.25rem" }}>*</span>}
          </span>
        )}
      >
        <Row gutter={16} style={{ alignItems: "stretch" }}>
          {/* Left — general info */}
          <Col xs={24} md={12}>
            <div style={{
              border: `1px solid ${tokens.color.border}`,
              borderRadius: tokens.borderRadius.md,
              padding: "1rem",
              background: tokens.color.white,
            }}>
              <div style={{ fontWeight: 600, marginBottom: "0.75rem", fontSize: "0.875rem", color: tokens.color.textPrimary }}>
                General Information
              </div>

              <Form.Item label="Name" name="name" rules={[{ required: true, message: "Product name is required" }]} style={{ marginBottom: "0.625rem" }}>
                <Input placeholder="Product Name" />
              </Form.Item>

              <Form.Item label="Description" name="description" rules={[{ required: true, message: "Description is required" }]} style={{ marginBottom: "0.625rem" }}>
                <TextArea rows={3} placeholder="Add Description......." />
              </Form.Item>

              <Form.Item label="Category" name="category" rules={[{ required: true, message: "Category is required" }]} style={{ marginBottom: "0.625rem" }}>
                <Select
                  placeholder="Select"
                  options={PRODUCT_CATEGORIES.map((cat) => ({ label: cat, value: cat }))}
                />
              </Form.Item>

              <Row gutter={12}>
                <Col xs={24} sm={12}>
                  <Form.Item label="Processing Time" name="processingTime" rules={[{ required: true, message: "Required" }]} style={{ marginBottom: 0 }}>
                    <Input placeholder="Enter Time" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Price" name="price" rules={[{ required: true, message: "Required" }]} style={{ marginBottom: 0 }}>
                    <InputNumber placeholder="0.00" prefix="$" min={0} precision={2} style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
              </Row>
            </div>
          </Col>

          {/* Right — media */}
          <Col xs={24} md={12} style={{ display: "flex" }}>
            <div style={{
              border: `1px solid ${tokens.color.border}`,
              borderRadius: tokens.borderRadius.md,
              padding: "1rem",
              flex: 1,
              background: tokens.color.white,
            }}>
              <div style={{ fontWeight: 600, marginBottom: "0.75rem", fontSize: "0.875rem", color: tokens.color.textPrimary }}>
                Product Media
              </div>
              <Form.Item label="Product Photos" style={{ marginBottom: 0 }} required>
                <UploadArea
                  value={addProductForm.imageFile}
                  onChange={(url) => dispatch(updateAddProductForm({ imageFile: url }))}
                />
              </Form.Item>
            </div>
          </Col>
        </Row>
      </Form>
    </BaseModal>
  );
};

export default AddProductModal;
