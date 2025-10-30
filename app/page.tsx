"use client";
import React, { useState } from "react";
import PopupModal from "./Component/PopupModal";
import SchemaSelector from "./Component/SchemaSelector";
import SuccessNotification from "./Component/SuccessNotification";

interface SchemaOption {
  label: string;
  value: string;
}

const schemaOptions: SchemaOption[] = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

const SegmentBuilder: React.FC = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchema, setSelectedSchema] = useState("");
  const [addedSchemas, setAddedSchemas] = useState<SchemaOption[]>([]);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const getAvailableOptions = (excludeIndex = -1): SchemaOption[] => {
    const selectedValues = addedSchemas
      .map((schema, idx) => (idx !== excludeIndex ? schema.value : null))
      .filter((v): v is string => v !== null);

    return schemaOptions.filter(
      (option) => !selectedValues.includes(option.value)
    );
  };

  const handleAddSchema = () => {
    if (selectedSchema) {
      const option = schemaOptions.find((opt) => opt.value === selectedSchema);
      if (option) {
        setAddedSchemas((prev) => [...prev, option]);
        setSelectedSchema("");
      }
    }
  };

  const handleSchemaChange = (index: number, newValue: string) => {
    const option = schemaOptions.find((opt) => opt.value === newValue);
    if (option) {
      const updated = [...addedSchemas];
      updated[index] = option;
      setAddedSchemas(updated);
    }
  };

  const handleRemoveSchema = (index: number) => {
    setAddedSchemas((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSaveSegment = () => {
    const data = {
      segment_name: segmentName,
      schema: addedSchemas.map((schema) => ({
        [schema.value]: schema.label,
      })),
    };

    console.log("Saving segment:", data);

    setShowSuccessPopup(true);
    setTimeout(() => setShowSuccessPopup(false), 3000);
    handleClosePopup();
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    setSegmentName("");
    setSelectedSchema("");
    setAddedSchemas([]);
  };

  const availableOptions = getAvailableOptions();

  return (
    <div className="min-h-screen bg-[#111112] flex items-center justify-center p-4 relative overflow-hidden">
      <button
        onClick={() => setIsPopupOpen(true)}
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition-colors cursor-pointer"
      >
        Save Segment
      </button>

      <PopupModal isOpen={isPopupOpen} onClose={handleClosePopup} title="Save Segment">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Segment Name
            </label>
            <input
              type="text"
              value={segmentName}
              onChange={(e) => setSegmentName(e.target.value)}
              placeholder="Enter segment name"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black text-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Add schema to segment
            </label>
            <select
              value={selectedSchema}
              onChange={(e) => setSelectedSchema(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-black text-black"
            >
              <option value="">Select schema</option>
              {availableOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleAddSchema}
            disabled={!selectedSchema}
            className="text-blue-600 hover:text-blue-700 font-medium text-sm disabled:text-gray-400 disabled:cursor-not-allowed"
          >
            + Add new schema
          </button>

          {addedSchemas.length > 0 && (
            <SchemaSelector
              addedSchemas={addedSchemas}
              availableOptions={availableOptions}
              onSchemaChange={handleSchemaChange}
              onRemoveSchema={handleRemoveSchema}
              getAvailableOptions={getAvailableOptions}
            />
          )}

          <div className="flex gap-3 pt-4">
            <button
              onClick={handleSaveSegment}
              disabled={!segmentName || addedSchemas.length === 0}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Save the Segment
            </button>
            <button
              onClick={handleClosePopup}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-md"
            >
              Cancel
            </button>
          </div>
        </div>
      </PopupModal>

      <SuccessNotification
        show={showSuccessPopup}
        message="Segment saved successfully!"
      />
    </div>
  );
};

export default SegmentBuilder;
