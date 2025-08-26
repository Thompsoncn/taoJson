import { useRef, type ChangeEvent } from 'react';

interface JsonInputProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  onLoadSample: () => void;
  onFileUpload: (content: string) => void;
  hasError: boolean;
}

export const JsonInput: React.FC<JsonInputProps> = ({
  value,
  onChange,
  onClear,
  onLoadSample,
  onFileUpload,
  hasError
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      if (content) {
        onFileUpload(content);
      }
    };
    reader.readAsText(file);
    
    // 清除文件选择，允许重复选择同一文件
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type === 'application/json' || file.name.endsWith('.json')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result as string;
          if (content) {
            onFileUpload(content);
          }
        };
        reader.readAsText(file);
      } else {
        alert('请选择JSON文件');
      }
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800">JSON输入</h2>
        <div className="flex space-x-3">
          <button
            onClick={onLoadSample}
            className="px-4 py-2 text-sm bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors font-medium"
          >
            加载示例
          </button>
          <button
            onClick={onClear}
            className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors font-medium"
          >
            清空
          </button>
        </div>
      </div>

      {/* 文件上传区域 */}
      <div
        className="mb-4 p-4 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-blue-400 transition-colors cursor-pointer bg-gray-50 hover:bg-gray-100"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="text-gray-500">
          <svg className="mx-auto h-8 w-8 mb-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          <p className="text-sm font-medium">点击或拖拽JSON文件到此处</p>
          <p className="text-xs text-gray-500 mt-1">支持.json文件和文本内容</p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {/* 文本输入区域 */}
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="在此输入JSON数据，或上传JSON文件..."
          className={`w-full h-64 p-4 border rounded-lg resize-none font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
            hasError ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-blue-500 hover:border-gray-400'
          }`}
        />
        {hasError && (
          <div className="absolute top-3 right-3">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          </div>
        )}
      </div>

      {/* 字符统计 */}
      <div className="mt-3 text-right text-sm text-gray-500 bg-gray-50 px-3 py-2 rounded-md">
        <span className="mr-4">字符数: <span className="font-medium">{value.length}</span></span>
        <span>行数: <span className="font-medium">{value.split('\n').length}</span></span>
      </div>
    </div>
  );
};
