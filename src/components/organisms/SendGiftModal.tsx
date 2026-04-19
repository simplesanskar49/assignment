import { Form, Input, Button, Row, Col, Typography } from "antd";
import BaseModal from "../templates/BaseModal";
import { useAppDispatch, useAppSelector } from "../../store";
import {
  closeGiftModal,
  openDetailModal,
  confirmOrder,
  updateRecipientForm,
} from "../../store/slices/sendItemSlice";
import { tokens } from "../../styles/tokens";

const SendGiftModal = () => {
  const dispatch = useAppDispatch();
  const { isGiftModalOpen, selectedItem, recipientForm } = useAppSelector((s) => s.sendItem);
  const [form] = Form.useForm();

  const handleClose = () => {
    form.resetFields();
    dispatch(closeGiftModal());
  };

  const handleBack = () => {
    form.resetFields();
    dispatch(closeGiftModal());
    if (selectedItem) dispatch(openDetailModal(selectedItem));
  };

  const handleFinish = () => {
    dispatch(confirmOrder());
    form.resetFields();
  };

  if (!selectedItem) return null;

  return (
    <BaseModal
      open={isGiftModalOpen}
      onClose={handleClose}
      title="Send Gift"
      subtitle="Send a gift instantly to your recipient through filing out the details to the connect."
      width={860}
      footer={
        <>
          <Button onClick={handleBack} style={{ minWidth: 80 }}>
            ← Back
          </Button>
          <Button
            type="primary"
            onClick={() => form.submit()}
            style={{ background: tokens.color.accent, borderColor: tokens.color.accent, minWidth: 130 }}
          >
            Confirm Order
          </Button>
        </>
      }
    >
      <Row gutter={24}>
        {/* Left — selected item summary */}
        <Col xs={24} md={7}>
          {/* Outer card — label + image + name/price all inside one border */}
          <div
            style={{
              border: `1px solid ${tokens.color.border}`,
              borderRadius: tokens.borderRadius.md,
              padding: "0.75rem",
            }}
          >
            <Typography.Text strong style={{ display: "block", marginBottom: "0.75rem", fontSize: "0.875rem" }}>
              Selected Item
            </Typography.Text>

            {/* Image — inner bordered tile with green background */}
            <div
              style={{
                background: tokens.color.imageBackground,
                border: `1px solid ${tokens.color.border}`,
                borderRadius: tokens.borderRadius.md,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "1rem",
                minHeight: 150,
                marginBottom: "0.75rem",
              }}
            >
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.name}
                style={{ maxHeight: 130, objectFit: "contain", display: "block" }}
              />
            </div>

            {/* Name + price */}
            <Typography.Text strong style={{ display: "block", fontSize: "0.875rem", marginBottom: "0.25rem" }}>
              {selectedItem.name}
            </Typography.Text>
            <Typography.Text strong style={{ fontSize: "1rem", color: tokens.color.success }}>
              ${selectedItem.price}
            </Typography.Text>
          </div>
        </Col>

        {/* Right — forms */}
        <Col xs={24} md={17}>
          <Form
            form={form}
            layout="vertical"
            onFinish={handleFinish}
            onValuesChange={(changed) => dispatch(updateRecipientForm(changed))}
            initialValues={recipientForm}
            requiredMark={(label, { required }) => (
              <span>
                {label}
                {required && <span style={{ color: "#ff4d4f", marginLeft: "0.25rem" }}>*</span>}
              </span>
            )}
          >
            {/* Recipient Details card */}
            <div
              style={{
                border: `1px solid ${tokens.color.border}`,
                borderRadius: tokens.borderRadius.md,
                padding: "1rem",
                marginBottom: "1rem",
              }}
            >
              <Typography.Text strong style={{ display: "block", fontSize: "0.875rem", marginBottom: "0.875rem" }}>
                Recipient Details
              </Typography.Text>

              <Form.Item
                label="Recipient Email"
                name="email"
                rules={[
                  { required: true, message: "Email is required" },
                  { type: "email", message: "Enter a valid email" },
                ]}
                style={{ marginBottom: "0.75rem" }}
              >
                <Input placeholder="Enter Email" />
              </Form.Item>

              {/* Name + Company — full width each */}
              <Row gutter={12}>
                <Col span={24}>
                  <Form.Item
                    label="Recipient Name"
                    name="name"
                    rules={[{ required: true, message: "Name is required" }]}
                    style={{ marginBottom: "0.75rem" }}
                  >
                    <Input placeholder="Enter Name" />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item
                    label="Recipient Company"
                    name="company"
                    rules={[{ required: true, message: "Company is required" }]}
                    style={{ marginBottom: 0 }}
                  >
                    <Input placeholder="Enter Company" />
                  </Form.Item>
                </Col>
              </Row>
            </div>

            {/* Address Details card */}
            <div
              style={{
                border: `1px solid ${tokens.color.border}`,
                borderRadius: tokens.borderRadius.md,
                padding: "1rem",
              }}
            >
              <Typography.Text strong style={{ display: "block", fontSize: "0.875rem", marginBottom: "0.875rem" }}>
                Address Details
              </Typography.Text>

              <Row gutter={12}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    label="Address Line 1"
                    name="addressLine1"
                    rules={[{ required: true, message: "Required" }]}
                    style={{ marginBottom: "0.75rem" }}
                  >
                    <Input placeholder="Enter Address" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Address Line 2" name="addressLine2" required={false} style={{ marginBottom: "0.75rem" }}>
                    <Input placeholder="Enter Address (optional)" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    label="Country"
                    name="country"
                    rules={[{ required: true, message: "Required" }]}
                    style={{ marginBottom: "0.75rem" }}
                  >
                    <Input placeholder="Country Name" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    label="Zip Code"
                    name="zipCode"
                    rules={[{ required: true, message: "Required" }]}
                    style={{ marginBottom: "0.75rem" }}
                  >
                    <Input placeholder="Enter Code" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    label="City"
                    name="city"
                    rules={[{ required: true, message: "Required" }]}
                    style={{ marginBottom: 0 }}
                  >
                    <Input placeholder="City Name" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    label="State"
                    name="state"
                    rules={[{ required: true, message: "Required" }]}
                    style={{ marginBottom: 0 }}
                  >
                    <Input placeholder="State Name" />
                  </Form.Item>
                </Col>
              </Row>
            </div>

          </Form>
        </Col>
      </Row>

    </BaseModal>
  );
};

export default SendGiftModal;
