// components/ConfirmDialog.tsx
import React from "react";

interface ConfirmDialogProps {
  isOpen: boolean;
  title?: string;
  description?: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onClose: () => void;
}

const DeleteDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title = "Delete Item",
  description = "This action cannot be undone.",
  confirmLabel = "Delete",
  onConfirm,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-sm p-6 bg-white rounded-2xl shadow-lg">
        {/* Title */}
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          {title}
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-500 mb-6">
          {description}
        </p>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:ring-2 focus:ring-red-500"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteDialog;
