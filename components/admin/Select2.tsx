"use client";

import { useEffect, useId, useRef } from "react";
import "select2/dist/css/select2.css";

type Option = { value: string; label: string };

export default function Select2({
  name,
  options,
  defaultValue = "",
  placeholder = "Select...",
  required = false,
}: {
  name: string;
  options: Option[];
  defaultValue?: string;
  placeholder?: string;
  required?: boolean;
}) {
  const id = useId();
  const ref = useRef<HTMLSelectElement | null>(null);

  useEffect(() => {
    let $: any;
    let $el: any;

    (async () => {
      const jqueryMod: any = await import("jquery");
      $ = jqueryMod.default || jqueryMod;
      await import("select2");

      if (!ref.current) return;
      $el = $(ref.current);

      $el.select2({
        width: "100%",
        placeholder,
        allowClear: !required,
      });

      if (defaultValue) $el.val(defaultValue).trigger("change");
    })();

    return () => {
      try {
        if ($el) $el.select2("destroy");
      } catch {}
    };
  }, [defaultValue, placeholder, required]);

  return (
    <select
      id={id}
      name={name}
      ref={ref}
      className="form-select"
      defaultValue={defaultValue}
      required={required}
    >
      {!required && <option value="">{placeholder}</option>}
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
