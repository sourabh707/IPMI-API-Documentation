import { useState, useCallback } from 'react';
import { detectType } from '../utils/typeDetector';
import { inferDescription } from '../utils/descriptionInfer';

function flattenSchema(obj, prefix = '') {
  const rows = [];
  if (typeof obj !== 'object' || obj === null) return rows;

  const entries = Array.isArray(obj)
    ? obj.slice(0, 1).map((v, i) => [`[${i}]`, v])
    : Object.entries(obj);

  for (const [key, value] of entries) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    const type = detectType(value);
    rows.push({
      key: fullKey,
      type,
      example: type === 'object' || type === 'array' ? '' : String(value),
      description: inferDescription(key),
      required: true,
    });
    if (type === 'object' || type === 'array') {
      rows.push(...flattenSchema(value, fullKey));
    }
  }
  return rows;
}

export function useJsonParser() {
  const [json, setJson] = useState('');
  const [parsed, setParsed] = useState(null);
  const [schema, setSchema] = useState([]);
  const [error, setError] = useState('');

  const parse = useCallback((input) => {
    setJson(input);
    if (!input.trim()) {
      setParsed(null);
      setSchema([]);
      setError('');
      return;
    }
    try {
      const obj = JSON.parse(input);
      setParsed(obj);
      setSchema(flattenSchema(obj));
      setError('');
    } catch (e) {
      setParsed(null);
      setSchema([]);
      setError(e.message);
    }
  }, []);

  return { json, parsed, schema, error, parse };
}
