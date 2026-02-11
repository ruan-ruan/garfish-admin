import React from 'react';
import './Layout.css';

interface LayoutProps {
  apps: any[];
}

const Layout: React.FC<LayoutProps> = ({ apps }) => {
  const navigateTo = (path: string) => {
    // 在微前端环境中，可以通过 window 对象访问 Garfish 路由
    if (window.garfish && window.garfish.router) {
      window.garfish.router.push({ path });
    } else {
      // 独立运行时直接修改 URL
      window.location.href = path;
    }
  };

  return (
    <div className="layout">
      <header className="header">
        <div className="logo">
          <h1>Garfish 微服务管理系统</h1>
        </div>
        <nav className="nav">
          <button 
            className="nav-button" 
            onClick={() => navigateTo('/')}
          >
            首页
          </button>
          <button 
            className="nav-button" 
            onClick={() => navigateTo('/react')}
          >
            React 子应用
          </button>
          <button 
            className="nav-button" 
            onClick={() => navigateTo('/vue')}
          >
            Vue 子应用
          </button>
        </nav>
      </header>
      
      <main className="main">
        <div id="subapp" className="subapp-container">
          <div className="welcome">
            <h2>欢迎使用 Garfish 微服务管理系统</h2>
            <p>请选择上方的导航菜单加载不同的子应用</p>
            <div className="app-status">
              <h3>子应用状态:</h3>
              <ul>
                {Array.isArray(apps) && apps.map(app => (
                  <li key={app.name}>
                    {app.name}: {app.mounted ? '已加载' : '未加载'}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;