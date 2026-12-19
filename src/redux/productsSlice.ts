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

// Fetch products continuously until a successful response.
export const fetchProducts = createAsyncThunk<
  Product[],
  void,
  { rejectValue: string }
>("products/fetchProducts", async (_, { signal }) => {
  const API_URL = "https://dummyjson.com/products?limit=0";

  let attempt = 0;

  while (!signal.aborted) {
    attempt++;

    try {
      console.log(`Fetching products... Attempt ${attempt}`);

      const response = await fetch(API_URL, {
        cache: "no-store",
        signal,
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data: ProductsResponse = await response.json();

      if (!Array.isArray(data.products)) {
        throw new Error("Invalid products response.");
      }

      console.log("Products loaded successfully!");

      return data.products;
    } catch (error) {
      if (signal.aborted) {
        throw error;
      }

      console.error(`Attempt ${attempt} failed:`, error);

      // Wait 5 seconds before the next request.
      await new Promise<void>((resolve, reject) => {
        const timeout = setTimeout(resolve, 5000);

        signal.addEventListener(
          "abort",
          () => {
            clearTimeout(timeout);
            reject(new Error("Product fetching cancelled."));
          },
          { once: true },
        );
      });
    }
  }

  throw new Error("Product fetching cancelled.");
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
        state.error = action.error.message || "Unable to load products.";
      });
  },
});

export const { setProducts, setLoading, setError } = productsSlice.actions;

export default productsSlice.reducer;
