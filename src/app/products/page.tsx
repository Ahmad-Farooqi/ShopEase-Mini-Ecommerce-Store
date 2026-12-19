"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

import ProductList from "../components/product-list";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { fetchProducts } from "../../redux/productsSlice";

export default function ProductsPage() {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  const category = searchParams.get("category") || "";

  const products = useAppSelector((state) => state.products.items);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  return <ProductList initialCategory={category} />;
}
