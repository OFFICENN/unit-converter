import { useState, useCallback, useMemo } from "react";
import {
  CATEGORIES,
  convert,
  formatResult,
  type CategoryDef,
  type UnitDef,
} from "../utils/unitData";

interface UnitConverterProps {
  categoryId: string;
  onShowToast: (message: string) => void;
}

export function UnitConverter({ categoryId, onShowToast }: UnitConverterProps) {
  const category = useMemo(
    () => CATEGORIES.find((c) => c.id === categoryId) as CategoryDef,
    [categoryId]
  );

  const [fromUnit, setFromUnit] = useState<string>(category.units[0].id);
  const [toUnit, setToUnit] = useState<string>(category.units[1]?.id ?? category.units[0].id);
  const [inputValue, setInputValue] = useState("1");

  const fromDef = category.units.find((u) => u.id === fromUnit) ?? category.units[0];
  const toDef = category.units.find((u) => u.id === toUnit) ?? category.units[1] ?? category.units[0];

  const numericValue = parseFloat(inputValue);
  const result = isNaN(numericValue) ? null : convert(numericValue, fromDef, toDef);

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    if (result !== null) {
      setInputValue(formatResult(result));
    }
  };

  const handleCopy = useCallback(() => {
    if (result === null) return;
    navigator.clipboard.writeText(formatResult(result));
    onShowToast("コピーしました");
  }, [result, onShowToast]);

  const allResults = useMemo(() => {
    if (isNaN(numericValue)) return [];
    return category.units
      .filter((u) => u.id !== fromUnit)
      .map((u) => ({
        unit: u,
        value: convert(numericValue, fromDef, u),
      }));
  }, [numericValue, category.units, fromUnit, fromDef]);

  return (
    <div className="space-y-5 animate-slide-up" key={categoryId}>
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-200 dark:border-gray-700 space-y-4">
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">
            変換元
          </label>
          <div className="flex gap-3">
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-lg font-medium"
              placeholder="0"
            />
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="w-44 px-3 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
            >
              {category.units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleSwap}
            className="p-2 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-200 dark:hover:bg-emerald-900/50 transition-colors"
            aria-label="入れ替え"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          </button>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">
            変換先
          </label>
          <div className="flex gap-3">
            <div
              onClick={handleCopy}
              className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-750 text-gray-900 dark:text-gray-100 text-lg font-medium cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors min-h-[46px] flex items-center"
              title="クリックでコピー"
            >
              {result !== null ? formatResult(result) : "—"}
            </div>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="w-44 px-3 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
            >
              {category.units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1.5">
            結果をクリックでコピー
          </p>
        </div>
      </div>

      {result !== null && (
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-5 text-white shadow-lg text-center animate-slide-up">
          <p className="text-sm opacity-80">
            {formatResult(numericValue)} {fromDef.label}
          </p>
          <p className="text-3xl font-bold mt-1">
            {formatResult(result)}
            <span className="text-base font-normal ml-2 opacity-80">
              {toDef.label}
            </span>
          </p>
        </div>
      )}

      {allResults.length > 0 && !isNaN(numericValue) && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
              すべての単位に変換
            </h3>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {allResults.map(({ unit, value }) => (
              <AllResultRow
                key={unit.id}
                unit={unit}
                value={value}
                isActive={unit.id === toUnit}
                onShowToast={onShowToast}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function AllResultRow({
  unit,
  value,
  isActive,
  onShowToast,
}: {
  unit: UnitDef;
  value: number;
  isActive: boolean;
  onShowToast: (msg: string) => void;
}) {
  const handleCopy = () => {
    navigator.clipboard.writeText(formatResult(value));
    onShowToast("コピーしました");
  };

  return (
    <button
      onClick={handleCopy}
      className={`w-full flex items-center justify-between px-5 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${
        isActive ? "bg-emerald-50 dark:bg-emerald-900/20" : ""
      }`}
    >
      <span className="text-sm text-gray-500 dark:text-gray-400">{unit.label}</span>
      <span
        className={`text-sm font-medium ${
          isActive
            ? "text-emerald-600 dark:text-emerald-400"
            : "text-gray-900 dark:text-gray-100"
        }`}
      >
        {formatResult(value)}
      </span>
    </button>
  );
}
