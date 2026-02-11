import React from 'react';
import { createRoot } from 'react-dom/client';
import { reactBridge } from '@garfish/bridge';
import App from './App';

declare global {
  interface Window {
    __GARFISH__?: boolean;
  }
}

const render = (props: any = {}) => {
  const { basename, dom } = props;
  const container = dom ? dom.querySelector('#root') : document.getElementById('root');
  
  if (!container) {
    throw new Error('Root container not found');
  }

  const root = createRoot(container);
  root.render(<App />);

  return () => {
    root.unmount();
  };
};

if (!window.__GARFISH__) {
  render();
}

export const provider = (props: any) => {
  return {
    render: () => render(props),
    destroy: () => {
      console.log('React 子应用卸载');
    },
  };
};