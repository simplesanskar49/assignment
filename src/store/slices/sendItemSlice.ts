import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { mockStoreItems, PRICE_RANGE_MAX } from "../../utils";
import type { SendItemFilters, StoreItem, RecipientForm } from "../../types";

interface SendItemState {
  items: StoreItem[];
  searchQuery: string;
  filters: SendItemFilters;
  selectedItem: StoreItem | null;
  selectedColor: string | null;
  selectedSize: string | null;
  selectedThumbnail: number;
  isDetailModalOpen: boolean;
  isGiftModalOpen: boolean;
  isSuccessVisible: boolean;
  recipientForm: RecipientForm;
}

const initialRecipientForm: RecipientForm = {
  email: "",
  name: "",
  company: "",
  addressLine1: "",
  addressLine2: "",
  country: "",
  zipCode: "",
  city: "",
  state: "",
};

const initialState: SendItemState = {
  items: mockStoreItems,
  searchQuery: "",
  filters: {
    categories: [],
    vendors: [],
    priceRange: [0, PRICE_RANGE_MAX],
  },
  selectedItem: null,
  selectedColor: null,
  selectedSize: null,
  selectedThumbnail: 0,
  isDetailModalOpen: false,
  isGiftModalOpen: false,
  isSuccessVisible: false,
  recipientForm: initialRecipientForm,
};

const sendItemSlice = createSlice({
  name: "sendItem",
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    toggleCategoryFilter(state, action: PayloadAction<string>) {
      const cat = action.payload;
      const idx = state.filters.categories.indexOf(cat);
      if (idx === -1) {
        state.filters.categories.push(cat);
      } else {
        state.filters.categories.splice(idx, 1);
      }
    },
    toggleVendorFilter(state, action: PayloadAction<string>) {
      const vendor = action.payload;
      const idx = state.filters.vendors.indexOf(vendor);
      if (idx === -1) {
        state.filters.vendors.push(vendor);
      } else {
        state.filters.vendors.splice(idx, 1);
      }
    },
    setPriceRange(state, action: PayloadAction<[number, number]>) {
      state.filters.priceRange = action.payload;
    },
    clearFilters(state) {
      state.filters = { categories: [], vendors: [], priceRange: [0, PRICE_RANGE_MAX] };
    },
    openDetailModal(state, action: PayloadAction<StoreItem>) {
      state.selectedItem = action.payload;
      state.selectedColor = action.payload.colors[0] ?? null;
      state.selectedSize = action.payload.sizes[0] ?? null;
      state.selectedThumbnail = 0;
      state.isDetailModalOpen = true;
    },
    closeDetailModal(state) {
      state.isDetailModalOpen = false;
    },
    setSelectedColor(state, action: PayloadAction<string>) {
      state.selectedColor = action.payload;
    },
    setSelectedSize(state, action: PayloadAction<string>) {
      state.selectedSize = action.payload;
    },
    setSelectedThumbnail(state, action: PayloadAction<number>) {
      state.selectedThumbnail = action.payload;
    },
    openGiftModal(state) {
      state.isDetailModalOpen = false;
      state.isGiftModalOpen = true;
      state.recipientForm = initialRecipientForm;
    },
    closeGiftModal(state) {
      state.isGiftModalOpen = false;
      state.recipientForm = initialRecipientForm;
    },
    updateRecipientForm(state, action: PayloadAction<Partial<RecipientForm>>) {
      state.recipientForm = { ...state.recipientForm, ...action.payload };
    },
    confirmOrder(state) {
      state.isGiftModalOpen = false;
      state.isSuccessVisible = true;
      state.selectedItem = null;
      state.recipientForm = initialRecipientForm;
    },
    closeSuccess(state) {
      state.isSuccessVisible = false;
    },
  },
});

export const {
  setSearchQuery,
  toggleCategoryFilter,
  toggleVendorFilter,
  setPriceRange,
  clearFilters,
  openDetailModal,
  closeDetailModal,
  setSelectedColor,
  setSelectedSize,
  setSelectedThumbnail,
  openGiftModal,
  closeGiftModal,
  updateRecipientForm,
  confirmOrder,
  closeSuccess,
} = sendItemSlice.actions;

export default sendItemSlice.reducer;
