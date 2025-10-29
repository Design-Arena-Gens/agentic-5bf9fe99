"use client";

import { useEffect, useState } from "react";
import VariantPicker from "@/components/VariantPicker";
import { getVariantsForProduct } from "@/lib/commerce";

interface VariantPickerWrapperProps {
  handle: string;
}

export default function VariantPickerWrapper({
  handle
}: VariantPickerWrapperProps) {
  const [variantId, setVariantId] = useState<string>("");
  const [variants, setVariants] = useState(
    [] as Awaited<ReturnType<typeof getVariantsForProduct>>
  );

  useEffect(() => {
    getVariantsForProduct(handle).then((data) => {
      setVariants(data);
      if (data.length) {
        setVariantId(data[0].id);
      }
    });
  }, [handle]);

  if (!variants.length) return null;

  return (
    <VariantPicker
      variants={variants}
      activeId={variantId}
      onChange={setVariantId}
    />
  );
}
