import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "./cartSlice";

type ProductsState = {
  items: Product[];
  loading: boolean;
  error: string | null;
};

type ProductsResponse = {
  products: Product[];
};

// Fetchproducts from the dummy json api.....
export const fetchProducts = createAsyncThunk<
  Product[],
  void,
  { rejectValue: string }
>("products/fetchProducts", async (_, { rejectWithValue }) => {
  try {
    const response = await fetch("https://dummyjson.com/products?limit=0", {
      cache: "no-store",
    });

    if (!response.ok) {
      return rejectWithValue("Failed to fetch products.");
    }

    const data: ProductsResponse = await response.json();

    return data.products;
  } catch {
    return rejectWithValue(
      "Unable to load products. Please check your internet connection.",
    );
  }
});

const initialState: ProductsState = {
  items: [],
  loading: false,
  error: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,

  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.error = null;
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Something went wrong while loading products.";
      });
  },
});

export const { setProducts, setLoading, setError } = productsSlice.actions;

export default productsSlice.reducer;
