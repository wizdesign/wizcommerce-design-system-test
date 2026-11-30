import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { WizSwitch } from './WizSwitch';

const meta = {
  component: WizSwitch,
  tags: ['ai-generated'],
} satisfies Meta<typeof WizSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {
  args: { 'aria-label': 'Notifications', checked: false },
};

export const On: Story = {
  args: { 'aria-label': 'Notifications', checked: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('switch', { name: /notifications/i })).toHaveAttribute('aria-checked', 'true');
  },
};

export const Small: Story = {
  args: { 'aria-label': 'Notifications', checked: true, size: 'sm' },
};
