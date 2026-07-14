import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";

interface Props {
  onUpload: (file: File) => Promise<void>;
  loading: boolean;
  imageUrl?: string;
}

export default function ImageUpload({ onUpload, loading, imageUrl }: Props) {
  const [preview, setPreview] = useState<string>("");

  const onDrop = useCallback(
    async (accepted: File[]) => {
      const file = accepted[0];
      if (!file) return;
      setPreview(URL.createObjectURL(file));
      await onUpload(file);
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".jpg", ".jpeg", ".png", ".webp"] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024,
  });

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-center">
        1. Upload Your Photo
      </h2>

      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition
          ${
            isDragActive
              ? "border-amber-400 bg-amber-400/10"
              : "border-gray-600 hover:border-amber-500"
          }
          ${loading ? "opacity-50 pointer-events-none" : ""}
        `}
      >
        <input {...getInputProps()} />

        {loading ? (
          <div className="py-8">
            <div className="animate-spin w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full mx-auto mb-3" />
            <p className="text-gray-400">Uploading...</p>
          </div>
        ) : preview || imageUrl ? (
          <img
            src={preview || imageUrl}
            alt="Preview"
            className="w-40 h-40 object-cover rounded-xl mx-auto"
          />
        ) : (
          <div className="py-8">
            <div className="text-4xl mb-3">📸</div>
            <p className="text-gray-300 font-medium">
              {isDragActive
                ? "Drop your photo here"
                : "Drag & drop or click to upload"}
            </p>
            <p className="text-gray-500 text-sm mt-1">
              JPG or PNG, max 5MB
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
