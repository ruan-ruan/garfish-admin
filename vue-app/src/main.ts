import { createApp } from 'vue'
import App from './App.vue'

declare global {
  interface Window {
    __GARFISH__?: boolean;
  }
}

let app: any = null;

const render = (props: any = {}) => {
  const { container } = props;
  app = createApp(App);
  
  const mountContainer = container ? container.querySelector('#app') : document.getElementById('app');
  
  if (mountContainer) {
    app.mount(mountContainer);
  }

  return () => {
    if (app) {
      app.unmount();
      app = null;
    }
  };
};

if (!window.__GARFISH__) {
  render();
}

export const provider = (props: any) => {
  return {
    render: () => render(props),
    destroy: () => {
      if (app) {
        app.unmount();
        app = null;
      }
      console.log('Vue 子应用卸载');
    },
  };
};