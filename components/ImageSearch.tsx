"use client";

import { useState } from "react";
import { UploadIcon } from "./icons";

export default function ImageSearch() {
  const [fileName, setFileName] = useState<string | null>(null);

  return (
    <div className="rounded-3xl border border-dashed border-emerald/60 bg-emerald/5 p-6 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-emerald shadow">
        <UploadIcon className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-base-900 dark:text-white">
        Image search
      </h3>
      <p className="mt-2 text-sm text-base-500">
        Upload a floor photo to find similar tiles using vision search.
      </p>
      <label className="mt-4 inline-block cursor-pointer rounded-full bg-emerald px-6 py-3 text-sm font-semibold text-white shadow hover:bg-emerald/90">
        {fileName ? fileName : "Upload Image"}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) {
              setFileName(file.name);
            }
          }}
        />
      </label>
      <p className="mt-3 text-xs text-base-400">
        JPG/PNG, max 10MB. Processes locally for privacy before sourcing
        matches.
      </p>
    </div>
  );
}
