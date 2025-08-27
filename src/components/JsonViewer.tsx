
import { JsonView, allExpanded, defaultStyles } from 'react-json-view-lite';
import 'react-json-view-lite/dist/index.css';

// 亮色主题样式
const lightStyles = {
  ...defaultStyles,
  container: 'font-mono text-sm',
  valueText: 'text-blue-600 font-semibold',
  labelText: 'text-purple-600 font-semibold',
  valueNull: 'text-red-500 font-semibold',
  valueUndefined: 'text-gray-500 font-semibold',
  valueBoolean: 'text-green-600 font-semibold',
  valueNumber: 'text-orange-600 font-semibold',
  valueString: 'text-teal-600 font-semibold',
  bracketText: 'text-gray-700 font-bold',
  colonText: 'text-gray-700 font-bold',
  commaText: 'text-gray-700 font-bold',
  arrowOpen: 'text-indigo-600',
  arrowClose: 'text-indigo-600',
  treeItem: 'hover:bg-gray-50',
  treeItemSelected: 'bg-gray-100',
};

interface JsonViewerProps {
  data: any;
  isValid: boolean;
  error: string | null;
  errorLine?: number;
  errorPosition?: string;
}

export const JsonViewer: React.FC<JsonViewerProps> = ({ data, isValid, error, errorLine, errorPosition }) => {
  if (!isValid) {
    if (error && errorLine) {
      // 创建错误信息的JSON对象
      const errorInfo = {
        error: {
          message: error,
          location: {
            line: errorLine,
            position: errorPosition || "解析失败"
          },
          type: "JSON_PARSE_ERROR",
          timestamp: new Date().toISOString()
        }
      };
      
      return (
        <div className="w-full h-full">
          <div className="h-full overflow-auto bg-white border border-red-200 p-4">
            <JsonView
              data={errorInfo}
              style={lightStyles}
              shouldExpandNode={allExpanded}
            />
          </div>
        </div>
      );
    }
    return null;
  }

  if (!data) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center bg-white border border-gray-200 p-8">
          <svg className="mx-auto h-16 w-16 mb-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-lg text-gray-500 font-medium">输入有效的JSON数据以查看可视化结果</p>
          <p className="text-sm text-gray-400 mt-2">支持对象、数组、字符串、数字等数据类型</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <div className="h-full overflow-auto bg-white border border-gray-200 p-4">
                  <JsonView
            data={data}
            style={lightStyles}
            shouldExpandNode={allExpanded}
          />
      </div>
    </div>
  );
};
