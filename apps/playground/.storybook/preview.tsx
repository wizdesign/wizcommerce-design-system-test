import type { Preview } from '@storybook/react-vite';
import { mswLoader } from 'msw-storybook-addon/csf3';
import { setupWorker } from 'msw/browser';
import '@wizdesign/ui/styles.css';
import '../src/app.css';
import { mswHandlers } from './msw-handlers';

const worker = setupWorker();

const setupMsw = async () => {
  await worker.start({
    quiet: true,
    serviceWorker: {
      url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
    },
  });
  return worker;
};

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
  loaders: [mswLoader(setupMsw)],
  async beforeEach({ msw }) {
    msw.use(...mswHandlers);
  },
};

export default preview;