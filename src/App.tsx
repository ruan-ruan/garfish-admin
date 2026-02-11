import React, { useState, useEffect } from 'react';
import Garfish from '@garfish/core';
import { reactBridge } from '@garfish/bridge';
import Layout from './components/Layout';

const garfish = new Garfish({
  // 沙箱配置
  sandbox: {
    open: true,
    snapshot: false,
  },
  // 插件配置
  plugins: [],
});

const App: React.FC = () => {
  const [apps, setApps] = useState<any[]>([]);

  useEffect(() => {
    const initGarfish = () => {
      try {
        garfish.run({
          basename: '/',
          domGetter: '#subapp',
          apps: [
            {
              name: 'react-app',
              activeWhen: '/react',
              entry: 'http://localhost:3004',
              props: {
                basename: '/react',
              },
            },
            {
              name: 'vue-app',
              activeWhen: '/vue',
              entry: 'http://localhost:3002',
              props: {
                basename: '/vue',
              },
            },
          ],
        });

        // 简化实现，直接使用初始应用列表
        const initialApps = [
          { name: 'react-app', mounted: false },
          { name: 'vue-app', mounted: false }
        ];
        setApps(initialApps);
      } catch (error) {
        console.error('Garfish 初始化失败:', error);
      }
    };

    initGarfish();
  }, []);

  return <Layout apps={apps} />;
};

export default App;