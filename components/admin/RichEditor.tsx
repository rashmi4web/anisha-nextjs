"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";

const TinyEditor = dynamic(
  async () => {
    const mod = await import("@tinymce/tinymce-react");
    return mod.Editor;
  },
  { ssr: false }
);

export default function RichEditor({
  name,
  initialValue = "",
}: {
  name: string;
  initialValue?: string;
}) {
  const [content, setContent] = useState<string>(initialValue);

  const apiKey = process.env.NEXT_PUBLIC_TINYMCE_API_KEY || "";

  // ✅ Force Tiny Cloud script so plugins load from CDN (not /plugins/...)
  const tinymceScriptSrc = apiKey
    ? `https://cdn.tiny.cloud/1/${apiKey}/tinymce/6/tinymce.min.js`
    : `https://cdn.tiny.cloud/1/no-api-key/tinymce/6/tinymce.min.js`;

  const init = useMemo(
    () => ({
      height: 320,
      menubar: true,

      readonly: false,
      disabled: false,

      // Use string plugin list (cloud loads these)
      plugins: "lists link image code table paste",

      toolbar:
        "undo redo | blocks | bold italic underline | bullist numlist | link image table | alignleft aligncenter alignright | code",

      paste_data_images: true,
      automatic_uploads: true,

      // quick image support (base64)
      images_upload_handler: async (blobInfo: any) => {
        return `data:${blobInfo.blob().type};base64,${blobInfo.base64()}`;
      },
    }),
    []
  );

  return (
    <>
      <TinyEditor
        apiKey={apiKey}
        tinymceScriptSrc={tinymceScriptSrc}  // ✅ THIS is the key fix
        initialValue={initialValue}
        onEditorChange={(newValue: string) => setContent(newValue)}
        init={init}
      />

      <input type="hidden" name={name} value={content} readOnly />
    </>
  );
}
