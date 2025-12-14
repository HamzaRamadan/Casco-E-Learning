import React from "react";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/solid";

interface Item {
  name: string;
  count: number;
}

interface FilterSectionProps {
  title: string;
  icon?: React.ReactNode;
  items: Item[];
  isOpen: boolean;
  onToggle: () => void;
  selected: string[];
  onChange: (name: string) => void;
}

const FilterSection: React.FC<FilterSectionProps> = ({
  title,
  icon,
  items,
  isOpen,
  onToggle,
  selected,
  onChange,
}) => {
  return (
    <div>
      {/* Header */}
      <div
        className="flex justify-between items-center cursor-pointer p-2 border-b"
        onClick={onToggle}
      >
        <h4 className="flex items-center text-sm  font-bold">
          {icon && <span className="mr-2 text-[#1D2026]">{icon}</span>}
          <div className="text-[#1D2026]">

          {title}
          </div>
        </h4>
        {isOpen ? (
          <ChevronUpIcon className="h-4 w-4 text-gray-600" />
        ) : (
          <ChevronDownIcon className="h-4 w-4 text-gray-600" />
        )}
      </div>

      {/* Content */}
      {isOpen && (
        <ul className="space-y-2 mt-2">
          {items.map((item, idx) => {
            const isSelected = selected.includes(item.name);
            return (
              <li
                key={idx}
                className="flex justify-between items-center text-sm"
              >
                <label className="inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onChange(item.name)}
                    className="form-checkbox text-[#3B99CC] w-[18px] h-[18px]"
                  />
                  <span
                    className={`ml-2 ${
                      isSelected
                        ? "text-[#3B99CC] "
                        : "text-gray-800"
                    }`}
                  >
                    {item.name}
                  </span>
                </label>
                <span
                  className={`text-xs ${
                    isSelected
                      ? "text-[#4E5566] font-medium"
                      : "text-gray-500"
                  }`}
                >
                  {item.count.toLocaleString()}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default FilterSection;
