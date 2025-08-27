import { useState, useCallback, useMemo } from 'react';

export interface JsonParseResult {
  data: any;
  isValid: boolean;
  error: string | null;
  errorLine?: number;
  errorPosition?: string;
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
      
      // 检测错误行号和位置
      let errorLine = 1;
      let errorPosition = "未知位置";
      
      try {
        const lines = input.split('\n');
        let currentPos = 0;
        
        for (let i = 0; i < lines.length; i++) {
          const line = lines[i];
          const testInput = lines.slice(0, i + 1).join('\n');
          
          try {
            JSON.parse(testInput);
            currentPos += line.length + 1; // +1 for newline
          } catch (parseError) {
            errorLine = i + 1;
            
            // 尝试确定更具体的位置
            try {
              // 测试当前行的不同位置
              for (let j = 0; j < line.length; j++) {
                const partialLine = line.substring(0, j + 1);
                const testPartial = lines.slice(0, i).join('\n') + '\n' + partialLine;
                try {
                  JSON.parse(testPartial);
                } catch {
                  errorPosition = `第${j + 1}个字符`;
                  break;
                }
              }
            } catch {
              errorPosition = "行首";
            }
            break;
          }
        }
      } catch {
        errorLine = 1;
        errorPosition = "开始位置";
      }
      
      setParseResult({
        data: null,
        isValid: false,
        error: errorMessage,
        errorLine,
        errorPosition,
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
      errorLine: undefined,
      errorPosition: undefined,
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
