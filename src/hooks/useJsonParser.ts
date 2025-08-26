import { useState, useCallback, useMemo } from 'react';

export interface JsonParseResult {
  data: any;
  isValid: boolean;
  error: string | null;
  formatted: string;
}

export const useJsonParser = () => {
  const [rawInput, setRawInput] = useState<string>('');
  const [parseResult, setParseResult] = useState<JsonParseResult>({
    data: null,
    isValid: false,
    error: null,
    formatted: ''
  });

  const parseJson = useCallback((input: string) => {
    if (!input.trim()) {
      setParseResult({
        data: null,
        isValid: false,
        error: null,
        formatted: ''
      });
      return;
    }

    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      
      setParseResult({
        data: parsed,
        isValid: true,
        error: null,
        formatted
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '未知解析错误';
      setParseResult({
        data: null,
        isValid: false,
        error: errorMessage,
        formatted: ''
      });
    }
  }, []);

  const updateInput = useCallback((input: string) => {
    setRawInput(input);
    parseJson(input);
  }, [parseJson]);

  const clearInput = useCallback(() => {
    setRawInput('');
    setParseResult({
      data: null,
      isValid: false,
      error: null,
      formatted: ''
    });
  }, []);

  const sampleData = useMemo(() => ({
    name: "taoJson示例",
    description: "一个轻量级的JSON解析工具",
    features: [
      "即时JSON解析",
      "可视化树形视图",
      "错误提示",
      "URL状态分享"
    ],
    metadata: {
      version: "1.0.0",
      author: "taoJson Team",
      tags: ["JSON", "解析", "可视化"]
    }
  }), []);

  const loadSampleData = useCallback(() => {
    const sampleJson = JSON.stringify(sampleData, null, 2);
    updateInput(sampleJson);
  }, [sampleData, updateInput]);

  return {
    rawInput,
    parseResult,
    updateInput,
    clearInput,
    loadSampleData,
    sampleData
  };
};
