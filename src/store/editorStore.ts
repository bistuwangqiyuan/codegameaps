// Editor Store - 代码编辑器状态管理
import { create } from 'zustand';

interface EditorState {
  htmlCode: string;
  cssCode: string;
  jsCode: string;
  
  isRunning: boolean;
  consoleOutput: string[];
  
  currentLesson: string | null;
  
  // Actions
  setHtmlCode: (code: string) => void;
  setCssCode: (code: string) => void;
  setJsCode: (code: string) => void;
  setAllCode: (html: string, css: string, js: string) => void;
  
  runCode: () => void;
  clearConsole: () => void;
  addConsoleLog: (message: string) => void;
  
  setCurrentLesson: (lessonId: string | null) => void;
  resetEditor: () => void;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  htmlCode: '',
  cssCode: '',
  jsCode: '',
  isRunning: false,
  consoleOutput: [],
  currentLesson: null,

  setHtmlCode: (code) => set({ htmlCode: code }),
  setCssCode: (code) => set({ cssCode: code }),
  setJsCode: (code) => set({ jsCode: code }),
  
  setAllCode: (html, css, js) => set({
    htmlCode: html,
    cssCode: css,
    jsCode: js,
  }),

  runCode: () => {
    set({ isRunning: true });
    // 实际运行逻辑由组件处理
    setTimeout(() => {
      set({ isRunning: false });
    }, 500);
  },

  clearConsole: () => set({ consoleOutput: [] }),
  
  addConsoleLog: (message) => set((state) => ({
    consoleOutput: [...state.consoleOutput, message],
  })),

  setCurrentLesson: (lessonId) => set({ currentLesson: lessonId }),

  resetEditor: () => set({
    htmlCode: '',
    cssCode: '',
    jsCode: '',
    consoleOutput: [],
    isRunning: false,
  }),
}));

