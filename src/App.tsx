
import { JsonInput } from './components/JsonInput';
import { JsonViewer } from './components/JsonViewer';
import { ErrorDisplay } from './components/ErrorDisplay';
import { useJsonParser } from './hooks/useJsonParser';
import { useUrlState } from './hooks/useUrlState';

function App() {
  const {
    rawInput,
    parseResult,
    updateInput,
    clearInput,
    loadSampleData
  } = useJsonParser();

  const { shareUrl } = useUrlState(rawInput, updateInput);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 头部 */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <h1 className="text-3xl font-bold text-gray-900">taoJson</h1>
              <span className="ml-4 text-base text-gray-600">轻量级JSON解析工具</span>
            </div>
            
            <div className="flex items-center space-x-4">
              {parseResult.isValid && rawInput.trim() && (
                <button
                  onClick={shareUrl}
                  className="btn-primary text-sm px-6 py-2.5"
                >
                  分享链接
                </button>
              )}
              
              <button
                onClick={loadSampleData}
                className="btn-secondary text-sm px-6 py-2.5"
              >
                加载示例
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 主要内容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* 左侧：JSON输入 */}
          <div className="space-y-8">
            <div className="card">
              <JsonInput
                value={rawInput}
                onChange={updateInput}
                onClear={clearInput}
                onLoadSample={loadSampleData}
                onFileUpload={updateInput}
                hasError={!!parseResult.error}
              />
            </div>
            
            {/* 错误显示 */}
            {parseResult.error && (
              <ErrorDisplay
                error={parseResult.error}
              />
            )}
          </div>

          {/* 右侧：JSON可视化 */}
          <div className="space-y-8">
            <div className="card">
              <JsonViewer
                data={parseResult.data}
                isValid={parseResult.isValid}
                error={parseResult.error}
              />
            </div>
            
            {/* 统计信息 */}
            {parseResult.isValid && parseResult.data && (
              <div className="card">
                <h3 className="text-lg font-medium text-gray-800 mb-6">数据统计</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <div className="text-gray-600 text-xs uppercase tracking-wide mb-1">数据类型</div>
                    <div className="font-semibold text-gray-900 text-lg">
                      {Array.isArray(parseResult.data) ? '数组' : '对象'}
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <div className="text-gray-600 text-xs uppercase tracking-wide mb-1">元素数量</div>
                    <div className="font-semibold text-gray-900 text-lg">
                      {Array.isArray(parseResult.data) 
                        ? parseResult.data.length 
                        : Object.keys(parseResult.data).length
                      }
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <div className="text-gray-600 text-xs uppercase tracking-wide mb-1">字符数</div>
                    <div className="font-semibold text-gray-900 text-lg">{rawInput.length}</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <div className="text-gray-600 text-xs uppercase tracking-wide mb-1">行数</div>
                    <div className="font-semibold text-gray-900 text-lg">{rawInput.split('\n').length}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* 页脚 */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-gray-500">
            <p className="text-base font-medium text-gray-700">taoJson - 一个轻量级的JSON解析与可视化工具</p>
            <p className="mt-2 text-gray-500">所有数据仅存在于内存中，支持URL分享，无需后端服务</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
