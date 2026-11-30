import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { WizBadge } from './WizBadge';

const meta = {
  component: WizBadge,
  tags: ['ai-generated'],
} satisfies Meta<typeof WizBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Filled: Story = {
  args: { children: 'Paid', color: 'green' },
};

export const Indicator: Story = {
  args: { children: 'Pending', type: 'indicator', color: 'yellow' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Pending')).toBeVisible();
  },
};

export const Outlined: Story = {
  args: { children: 'Overdue', type: 'outlined', color: 'red' },
};

export const Inline: Story = {
  args: { children: 'Shipped', type: 'inline', color: 'blue', size: 'md' },
};
