import React from 'react';

interface ErrorDisplayProps {
  error: string | null;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ error }) => {
  if (!error) {
    return null;
  }

  const getErrorSuggestions = (errorMsg: string) => {
    const suggestions: string[] = [];
    
    if (errorMsg.includes('Unexpected token')) {
      suggestions.push('检查JSON语法，确保所有字符串用双引号包围');
      suggestions.push('检查逗号使用，对象和数组的最后一个元素后不应有逗号');
      suggestions.push('检查括号匹配，确保所有花括号和方括号正确闭合');
    }
    
    if (errorMsg.includes('Unexpected end')) {
      suggestions.push('JSON数据可能不完整，检查是否缺少闭合括号');
      suggestions.push('确保JSON字符串完整，没有被截断');
    }
    
    if (errorMsg.includes('Unexpected number')) {
      suggestions.push('检查数字格式，确保数字前后有正确的分隔符');
      suggestions.push('确保数字不是以0开头的多位数（除非是0.xxx）');
    }
    
    if (errorMsg.includes('Unexpected string')) {
      suggestions.push('检查字符串格式，确保使用双引号而不是单引号');
      suggestions.push('检查字符串中的转义字符是否正确');
    }
    
    // 通用建议
    if (suggestions.length === 0) {
      suggestions.push('使用在线JSON验证工具检查语法');
      suggestions.push('确保JSON格式符合RFC 7159标准');
      suggestions.push('检查是否有隐藏字符或编码问题');
    }
    
    return suggestions;
  };

  const suggestions = getErrorSuggestions(error);

  return (
    <div className="w-full bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        </div>
        
        <div className="ml-3 flex-1">
          <h3 className="text-sm font-medium text-red-800 mb-2">
            JSON解析错误
          </h3>
          
          <div className="text-sm text-red-700 mb-3">
            <p className="font-mono bg-red-100 px-2 py-1 rounded text-xs">
              {error}
            </p>
          </div>
          
          {suggestions.length > 0 && (
            <div className="mt-3">
              <h4 className="text-sm font-medium text-red-800 mb-2">
                建议修复方法：
              </h4>
              <ul className="list-disc list-inside space-y-1">
                {suggestions.map((suggestion, index) => (
                  <li key={index} className="text-sm text-red-700">
                    {suggestion}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          <div className="mt-3 text-xs text-red-600">
            <p>💡 提示：您可以尝试使用"加载示例"按钮查看正确的JSON格式</p>
          </div>
        </div>
      </div>
    </div>
  );
};
