
import { useState, useEffect } from 'react';
import { JsonInput } from './components/JsonInput';
import { JsonViewer } from './components/JsonViewer';
import { ErrorDisplay } from './components/ErrorDisplay';
import { useJsonParser } from './hooks/useJsonParser';
import { useUrlState } from './hooks/useUrlState';

function App() {
  const {
    rawInput,
    parseResult,
    updateInput
  } = useJsonParser();

  // JSON名称状态
  const [jsonName, setJsonName] = useState<string>('');
  

  


  const { shareUrl } = useUrlState(rawInput, updateInput);
  
  // 更新浏览器标签页标题
  useEffect(() => {
    if (jsonName.trim()) {
      document.title = `${jsonName} - taoJson`;
    } else {
      document.title = 'taoJson - 轻量级JSON解析工具';
    }
  }, [jsonName]);
  








  return (
    <div className="min-h-screen bg-gray-50">
      {/* 头部 */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="flex items-center h-16 px-6">
          {/* 左侧：taoJson标题 + JSON名称输入框 */}
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-900">taoJson</h1>
            
            {/* JSON名称输入框 */}
            <div className="flex items-center space-x-2">
              <input
                type="text"
                placeholder="JSON名称..."
                value={jsonName}
                onChange={(e) => setJsonName(e.target.value)}
                className="px-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-48"
              />
            </div>
          </div>
          
          {/* 右侧：分享链接按钮 */}
          <div className="flex items-center space-x-3 ml-auto">
            {parseResult.isValid && rawInput.trim() && (
              <button
                onClick={shareUrl}
                className="px-3 py-1.5 text-sm border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                分享链接
              </button>
            )}
          </div>
        </div>
      </header>

            {/* 主要内容 */}
      <main className="h-screen flex">
        {/* 左侧：JSON输入 */}
        <div className="w-1/2 bg-white border-r border-gray-200">
          <JsonInput
            value={rawInput}
            onChange={updateInput}
            hasError={!!parseResult.error}
          />
          
          {/* 错误显示 */}
          {parseResult.error && (
            <ErrorDisplay
              error={parseResult.error}
            />
          )}
        </div>

        {/* 右侧：JSON可视化 */}
        <div className="w-1/2 bg-gray-50">
          <JsonViewer
            data={parseResult.data}
            isValid={parseResult.isValid}
            error={parseResult.error}
            errorLine={parseResult.errorLine}
            errorPosition={parseResult.errorPosition}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
