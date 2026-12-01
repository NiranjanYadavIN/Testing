'use client';

import React, { useState, useEffect, useRef } from 'react';

interface NumericInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'type' | 'min' | 'max'> {
  value: number;
  onValueChange: (val: number) => void;
  min?: number;
  max?: number;
  integer?: boolean;
  fallback?: number;
}

export default function NumericInput({
  value,
  onValueChange,
  min,
  max,
  integer = false,
  fallback,
  onFocus,
  onBlur,
  ...rest
}: NumericInputProps) {
  const [text, setText] = useState<string>(() => (Number.isFinite(value) ? String(value) : ''));
  const isFocusedRef = useRef(false);

  useEffect(() => {
    if (!isFocusedRef.current) {
      setText(Number.isFinite(value) ? String(value) : '');
    }
  }, [value]);

  const clampValue = (num: number): number => {
    let result = integer ? Math.trunc(num) : num;
    if (min !== undefined && result < min) result = min;
    if (max !== undefined && result > max) result = max;
    return result;
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    isFocusedRef.current = true;
    onFocus?.(e);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setText(raw);

    if (raw.trim() === '' || raw === '-' || raw === '.' || raw === '-.') {
      return;
    }

    const parsed = integer ? parseInt(raw, 10) : Number(raw);
    if (!Number.isNaN(parsed) && Number.isFinite(parsed)) {
      onValueChange(clampValue(parsed));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    isFocusedRef.current = false;
    const raw = e.target.value.trim();
    const parsed = integer ? parseInt(raw, 10) : Number(raw);

    if (raw === '' || Number.isNaN(parsed) || !Number.isFinite(parsed)) {
      const safeFallback = clampValue(fallback !== undefined ? fallback : min !== undefined ? min : 0);
      setText(String(safeFallback));
      onValueChange(safeFallback);
    } else {
      const clamped = clampValue(parsed);
      setText(String(clamped));
      onValueChange(clamped);
    }

    onBlur?.(e);
  };

  return (
    <input
      {...rest}
      type="number"
      min={min}
      max={max}
      value={text}
      onFocus={handleFocus}
      onChange={handleChange}
      onBlur={handleBlur}
    />
  );
}
