import { Modal } from "antd";
import { useAppDispatch, useAppSelector } from "../store";
import { closeSuccess } from "../store/slices/productSlice";
import { ProductTable, AddProductModal, SuccessCard } from "../components";

const ProductListPage = () => {
  const dispatch = useAppDispatch();
  const { isSuccessVisible } = useAppSelector((s) => s.products);

  return (
    <>
      <ProductTable tableHeight={560} />
      <AddProductModal />

      {/* Success modal */}
      <Modal
        open={isSuccessVisible}
        footer={null}
        onCancel={() => dispatch(closeSuccess())}
        centered
        width={400}
      >
        <SuccessCard
          title="Product Added Successfully"
          subtitle="Your product is now live on the platform."
          onClose={() => dispatch(closeSuccess())}
        />
      </Modal>
    </>
  );
};

export default ProductListPage;
