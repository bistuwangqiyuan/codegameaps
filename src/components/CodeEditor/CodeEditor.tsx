// Code Editor Component - Monaco Editor
import { useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { useEditorStore } from '../../store/editorStore';
import { Play, RotateCcw, Save } from 'lucide-react';

interface CodeEditorProps {
  onRun?: () => void;
  onSave?: () => void;
}

export default function CodeEditor({ onRun, onSave }: CodeEditorProps) {
  const {
    htmlCode,
    cssCode,
    jsCode,
    setHtmlCode,
    setCssCode,
    setJsCode,
    isRunning,
    runCode,
    resetEditor,
  } = useEditorStore();

  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js'>('html');
  const [isPreviewVisible, setIsPreviewVisible] = useState(true);

  const iframeRef = useRef<HTMLIFrameElement>(null);

  // 自动运行代码（防抖）
  useEffect(() => {
    const timer = setTimeout(() => {
      updatePreview();
    }, 500);

    return () => clearTimeout(timer);
  }, [htmlCode, cssCode, jsCode]);

  const updatePreview = () => {
    if (!iframeRef.current) return;

    const document = iframeRef.current.contentDocument;
    if (!document) return;

    const content = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, -apple-system, sans-serif; }
    ${cssCode}
  </style>
</head>
<body>
  ${htmlCode}
  <script>
    // 劫持 console 方法发送到父窗口
    (function() {
      const originalLog = console.log;
      const originalError = console.error;
      const originalWarn = console.warn;
      
      console.log = function(...args) {
        window.parent.postMessage({ type: 'console', level: 'log', message: args.join(' ') }, '*');
        originalLog.apply(console, args);
      };
      
      console.error = function(...args) {
        window.parent.postMessage({ type: 'console', level: 'error', message: args.join(' ') }, '*');
        originalError.apply(console, args);
      };
      
      console.warn = function(...args) {
        window.parent.postMessage({ type: 'console', level: 'warn', message: args.join(' ') }, '*');
        originalWarn.apply(console, args);
      };
      
      // 捕获错误
      window.addEventListener('error', function(e) {
        window.parent.postMessage({ 
          type: 'console', 
          level: 'error', 
          message: e.message + ' (line ' + e.lineno + ')' 
        }, '*');
      });
    })();
    
    try {
      ${jsCode}
    } catch (error) {
      console.error('JavaScript Error: ' + error.message);
    }
  </script>
</body>
</html>
    `;

    document.open();
    document.write(content);
    document.close();
  };

  const handleRun = () => {
    runCode();
    updatePreview();
    onRun?.();
  };

  const handleReset = () => {
    if (confirm('确定要重置代码吗？这将清除所有更改。')) {
      resetEditor();
    }
  };

  const getEditorCode = () => {
    switch (activeTab) {
      case 'html': return htmlCode;
      case 'css': return cssCode;
      case 'js': return jsCode;
    }
  };

  const setEditorCode = (code: string) => {
    switch (activeTab) {
      case 'html': setHtmlCode(code); break;
      case 'css': setCssCode(code); break;
      case 'js': setJsCode(code); break;
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-900">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('html')}
            className={`px-4 py-1.5 rounded font-medium transition ${
              activeTab === 'html'
                ? 'bg-orange-500 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            HTML
          </button>
          <button
            onClick={() => setActiveTab('css')}
            className={`px-4 py-1.5 rounded font-medium transition ${
              activeTab === 'css'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            CSS
          </button>
          <button
            onClick={() => setActiveTab('js')}
            className={`px-4 py-1.5 rounded font-medium transition ${
              activeTab === 'js'
                ? 'bg-yellow-500 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            JavaScript
          </button>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleReset}
            className="px-3 py-1.5 rounded bg-gray-700 text-gray-300 hover:bg-gray-600 transition flex items-center gap-2"
            title="重置代码"
          >
            <RotateCcw size={16} />
            重置
          </button>
          {onSave && (
            <button
              onClick={onSave}
              className="px-3 py-1.5 rounded bg-blue-600 text-white hover:bg-blue-700 transition flex items-center gap-2"
              title="保存代码"
            >
              <Save size={16} />
              保存
            </button>
          )}
          <button
            onClick={handleRun}
            disabled={isRunning}
            className="px-4 py-1.5 rounded bg-green-600 text-white hover:bg-green-700 transition flex items-center gap-2 disabled:opacity-50"
          >
            <Play size={16} />
            {isRunning ? '运行中...' : '运行'}
          </button>
        </div>
      </div>

      {/* Editor and Preview */}
      <div className="flex-1 flex overflow-hidden">
        {/* Code Editor */}
        <div className="flex-1 border-r border-gray-700">
          <Editor
            height="100%"
            language={activeTab === 'js' ? 'javascript' : activeTab}
            theme="vs-dark"
            value={getEditorCode()}
            onChange={(value) => setEditorCode(value || '')}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: 'on',
              roundedSelection: true,
              scrollBeyondLastLine: false,
              automaticLayout: true,
              tabSize: 2,
              wordWrap: 'on',
            }}
          />
        </div>

        {/* Preview */}
        {isPreviewVisible && (
          <div className="flex-1 flex flex-col bg-white">
            <div className="px-4 py-2 bg-gray-100 border-b flex items-center justify-between">
              <span className="font-medium text-gray-700">预览</span>
              <button
                onClick={() => setIsPreviewVisible(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <iframe
              ref={iframeRef}
              className="flex-1 w-full h-full border-0"
              sandbox="allow-scripts"
              title="Preview"
            />
          </div>
        )}
      </div>

      {/* Show preview button when hidden */}
      {!isPreviewVisible && (
        <button
          onClick={() => setIsPreviewVisible(true)}
          className="fixed bottom-4 right-4 px-4 py-2 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700"
        >
          显示预览
        </button>
      )}
    </div>
  );
}

// Need to import useState
import { useState } from 'react';

