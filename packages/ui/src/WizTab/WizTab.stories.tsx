import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { WizTab } from './WizTab';

const meta = {
  component: WizTab,
  tags: ['ai-generated'],
} satisfies Meta<typeof WizTab>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Underline: Story = {
  args: { children: 'Summary', variant: 'underline', selected: true, role: 'tab', 'aria-controls': 'panel-summary' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('tab', { name: /summary/i })).toHaveAttribute('aria-selected', 'true');
  },
};

export const WithCount: Story = {
  args: { children: 'Items', variant: 'chip', count: 4 },
};

export const Disabled: Story = {
  args: { children: 'Archived', variant: 'underline', disabled: true, role: 'tab' },
};
