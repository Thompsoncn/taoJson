
import { JsonView, allExpanded, defaultStyles } from 'react-json-view-lite';
import 'react-json-view-lite/dist/index.css';

interface JsonViewerProps {
  data: any;
  isValid: boolean;
  error: string | null;
}

export const JsonViewer: React.FC<JsonViewerProps> = ({ data, isValid, error }) => {
  if (!isValid || error) {
    return null;
  }

  if (!data) {
    return (
      <div className="w-full h-64 flex items-center justify-center text-gray-500">
        <div className="text-center">
          <svg className="mx-auto h-12 w-12 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p>输入有效的JSON数据以查看可视化结果</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">JSON可视化</h2>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <span>类型: {Array.isArray(data) ? '数组' : '对象'}</span>
          <span>|</span>
          <span>键数: {Array.isArray(data) ? data.length : Object.keys(data).length}</span>
        </div>
      </div>
      
      <div className="border rounded-lg overflow-hidden bg-white">
        <div className="bg-gray-50 px-4 py-2 border-b">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">树形视图</span>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-gray-500">支持展开/折叠、搜索、复制</span>
            </div>
          </div>
        </div>
        
        <div className="max-h-96 overflow-auto">
          <JsonView
            data={data}
            style={defaultStyles}
            shouldExpandNode={allExpanded}
          />
        </div>
      </div>
    </div>
  );
};
