import { Modal } from "antd";
import { useAppDispatch, useAppSelector } from "../store";
import { closeSuccess } from "../store/slices/sendItemSlice";
import { ProductGrid, ItemDetailsModal, SendGiftModal, SuccessCard } from "../components";

const SendItemPage = () => {
  const dispatch = useAppDispatch();
  const { isSuccessVisible } = useAppSelector((s) => s.sendItem);

  return (
    <>
      <ProductGrid />
      <ItemDetailsModal />
      <SendGiftModal />

      {/* Success modal */}
      <Modal open={isSuccessVisible} footer={null} onCancel={() => dispatch(closeSuccess())} centered width={400}>
        <SuccessCard
          title="Order Sent Successfully!"
          subtitle="Your order has been successfully created."
          onClose={() => dispatch(closeSuccess())}
        />
      </Modal>
    </>
  );
};

export default SendItemPage;
