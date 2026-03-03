"use client";

import dynamic from "next/dynamic";

type Option = { value: string; label: string };

const ReactSelect = dynamic(() => import("react-select"), { ssr: false });

export default function SelectSearch({
  name,
  options,
  defaultValue,
  placeholder = "Select...",
  required = false,
}: {
  name: string;
  options: Option[];
  defaultValue?: string;
  placeholder?: string;
  required?: boolean;
}) {
  const selected = options.find((o) => o.value === defaultValue) || null;

  return (
    <>
      <ReactSelect
        options={options}
        defaultValue={selected}
        placeholder={placeholder}
        isClearable={!required}
        onChange={(val: any) => {
          const hidden = document.getElementById(name) as HTMLInputElement | null;
          if (hidden) hidden.value = val ? val.value : "";
        }}
      />

      {/* Hidden input submitted with form */}
      <input id={name} type="hidden" name={name} defaultValue={defaultValue || ""} />
    </>
  );
}
