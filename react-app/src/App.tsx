import React, { useState } from 'react';
import './App.css';

const App: React.FC = () => {
  const [count, setCount] = useState(0);

  const handleNavigate = (path: string) => {
    // 在微前端环境中，可以通过 window 对象访问 Garfish 路由
    if (window.garfish && window.garfish.router) {
      window.garfish.router.push({ path });
    } else {
      // 独立运行时直接修改 URL
      window.location.href = path;
    }
  };

  return (
    <div className="react-app">
      <header className="app-header">
        <h1>React 子应用</h1>
        <p>这是一个使用 React 18 + Rspack 构建的微服务子应用</p>
      </header>
      
      <main className="app-main">
        <div className="feature-section">
          <h2>功能演示</h2>
          <div className="counter">
            <p>计数器: {count}</p>
            <button onClick={() => setCount(count + 1)}>增加</button>
            <button onClick={() => setCount(count - 1)}>减少</button>
            <button onClick={() => setCount(0)}>重置</button>
          </div>
          
          <div className="navigation">
            <h3>导航</h3>
            <button onClick={() => handleNavigate('/')}>返回主应用</button>
            <button onClick={() => handleNavigate('/vue')}>切换到 Vue 应用</button>
          </div>
          
          <div className="info">
            <h3>应用信息</h3>
            <ul>
              <li>技术栈: React 18 + TypeScript</li>
              <li>构建工具: Rspack</li>
              <li>端口: 3001</li>
              <li>状态: 已加载</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;