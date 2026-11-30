import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { WizCheckbox } from './WizCheckbox';

const meta = {
  component: WizCheckbox,
  tags: ['ai-generated'],
} satisfies Meta<typeof WizCheckbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unchecked: Story = {
  args: { label: 'Email me order updates' },
};

export const Checked: Story = {
  args: { label: 'Email me order updates', checked: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', { name: /email me order updates/i })).toBeChecked();
  },
};

export const Indeterminate: Story = {
  args: { label: 'Select all', indeterminate: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', { name: /select all/i })).toHaveAttribute('aria-checked', 'mixed');
  },
};
