interface JsonInputProps {
  value: string;
  onChange: (value: string) => void;
  hasError: boolean;
}

export const JsonInput: React.FC<JsonInputProps> = ({
  value,
  onChange,
  hasError
}) => {

  // 默认样式
  const inputStyles = {
    bg: hasError ? 'bg-red-50' : 'bg-gray-50',
    text: 'text-gray-900',
    placeholder: 'placeholder-gray-500'
  };

  return (
    <div className="w-full h-full">
      {/* 文本输入区域 */}
      <div className="relative w-full h-full">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="在此输入JSON数据..."
          className={`w-full h-full p-4 border-0 resize-none font-mono text-sm focus:outline-none focus:ring-0 transition-colors ${inputStyles.bg} ${inputStyles.text} ${inputStyles.placeholder}`}
        />
        {hasError && (
          <div className="absolute top-3 right-3">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          </div>
        )}
      </div>
    </div>
  );
};
