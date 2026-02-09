import { useFormikContext } from "formik";
import { useEffect, useState } from "react";
import { useQuill } from "react-quilljs";
import Quill from "quill";
import "quill/dist/quill.snow.css";

// ✅ Register format once
const CodeBlock = Quill.import("formats/code-block");
Quill.register(CodeBlock, true);

const ArticleEditorField = ({ name, label }) => {
  const { values, setFieldValue, errors, touched } = useFormikContext();
  const [initialized, setInitialized] = useState(false);

  const { quill, quillRef } = useQuill({
    theme: "snow",
    modules: {
      toolbar: [
        [{ header: [false, 1, 2, 3, 4] }],
        ["bold", "italic"],
        [{ list: "ordered" }, { list: "bullet" }],
        ["link", "image"],
        ["code-block"],
      ],
    },
  });

  // ✅ Set initial / updated value
  useEffect(() => {
    if (!quill || initialized) return;
    const html = values[name] || "";
    quill.root.innerHTML = html;
    setInitialized(true);
  }, [quill]);
  
  // ✅ Sync editor → Formik
  useEffect(() => {
    if (!quill) return;

    const handler = () => {
      setFieldValue(name, quill.root.innerHTML);
    };

    quill.on("text-change", handler);
    return () => quill.off("text-change", handler);
  }, [quill]);

  return (
    <div className="space-y-4 bg-white">
      {label && <label className="text-[14px] font-medium">{label}</label>}

      <div className="border rounded-lg p-3 space-y-2">
        <div ref={quillRef} className="min-h-[200px]" />

        {errors?.[name] && touched?.[name] && (
          <div className="text-red-500 text-[12px] lowercase">
            {errors[name]}
          </div>
        )}
      </div>
    </div>
  );
};

export default ArticleEditorField;
