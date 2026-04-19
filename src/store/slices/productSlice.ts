import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { mockProducts } from "../../utils";
import type { Product, ProductTab } from "../../types";

interface AddProductForm {
  name: string;
  description: string;
  category: string;
  processingTime: string;
  price: string;
  imageFile: string | null;
}

interface ProductState {
  products: Product[];
  activeTab: ProductTab;
  searchQuery: string;
  isAddModalOpen: boolean;
  isSuccessVisible: boolean;
  addProductForm: AddProductForm;
  selectedCategory: string;
}

const initialForm: AddProductForm = {
  name: "",
  description: "",
  category: "",
  processingTime: "",
  price: "",
  imageFile: null,
};

const initialState: ProductState = {
  products: mockProducts,
  activeTab: "All",
  searchQuery: "",
  isAddModalOpen: false,
  isSuccessVisible: false,
  addProductForm: initialForm,
  selectedCategory: "All Categories",
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setActiveTab(state, action: PayloadAction<ProductTab>) {
      state.activeTab = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setSelectedCategory(state, action: PayloadAction<string>) {
      state.selectedCategory = action.payload;
    },
    openAddModal(state) {
      state.isAddModalOpen = true;
      state.addProductForm = initialForm;
    },
    closeAddModal(state) {
      state.isAddModalOpen = false;
      state.addProductForm = initialForm;
    },
    updateAddProductForm(state, action: PayloadAction<Partial<AddProductForm>>) {
      state.addProductForm = { ...state.addProductForm, ...action.payload };
    },
    submitAddProduct(state) {
      const form = state.addProductForm;
      const newProduct: Product = {
        id: String(Date.now()),
        name: form.name || "New Product",
        description: form.description,
        category: form.category,
        processingTime: form.processingTime,
        price: parseFloat(form.price) || 0,
        rating: 0,
        status: "Active",
        imageUrl: form.imageFile ?? "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop",
      };
      state.products.unshift(newProduct);
      state.isAddModalOpen = false;
      state.isSuccessVisible = true;
      state.addProductForm = initialForm;
    },
    closeSuccess(state) {
      state.isSuccessVisible = false;
    },
  },
});

export const {
  setActiveTab,
  setSearchQuery,
  setSelectedCategory,
  openAddModal,
  closeAddModal,
  updateAddProductForm,
  submitAddProduct,
  closeSuccess,
} = productSlice.actions;

export default productSlice.reducer;
