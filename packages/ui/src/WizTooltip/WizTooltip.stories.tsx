import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { WizTooltip } from './WizTooltip';

const meta = {
  component: WizTooltip,
  tags: ['ai-generated'],
} satisfies Meta<typeof WizTooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Description: Story = {
  args: { content: '8.25% sales tax, CA', children: <span tabIndex={0}>Tax</span> },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Tax')).toHaveAttribute('aria-describedby');
  },
};

export const AsLabel: Story = {
  args: { content: 'Add product', asLabel: true, children: <span tabIndex={0}>Add</span> },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Add')).toHaveAttribute('aria-labelledby');
  },
};

export const Large: Story = {
  args: { content: 'Full product description', size: 'lg', children: <span tabIndex={0}>Details</span> },
};
