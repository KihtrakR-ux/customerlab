"use client";
import React from "react";
import { X } from "lucide-react";

interface SchemaOption {
  label: string;
  value: string;
}

interface SchemaSelectorProps {
  addedSchemas: SchemaOption[];
  availableOptions: SchemaOption[];
  onSchemaChange: (index: number, newValue: string) => void;
  onRemoveSchema: (index: number) => void;
  getAvailableOptions: (excludeIndex?: number) => SchemaOption[];
}

const SchemaSelector: React.FC<SchemaSelectorProps> = ({
  addedSchemas,
  onSchemaChange,
  onRemoveSchema,
  getAvailableOptions,
}) => {
  return (
    <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 space-y-3">
      {addedSchemas.map((schema, index) => (
        <div key={index} className="flex items-center gap-2">
          <select
            value={schema.value}
            onChange={(e) => onSchemaChange(index, e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black bg-white text-black cursor-pointer"
          >
            {getAvailableOptions(index).map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
            <option value={schema.value}>{schema.label}</option>
          </select>
          <button
            onClick={() => onRemoveSchema(index)}
            className="text-red-500 hover:text-red-700 p-1"
          >
            <X size={20} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default SchemaSelector;
