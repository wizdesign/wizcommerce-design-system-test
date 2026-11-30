import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { WizInput } from './WizInput';

const meta = {
  component: WizInput,
  tags: ['ai-generated'],
} satisfies Meta<typeof WizInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: 'Company', placeholder: 'Hollis & Co.' },
};

export const WithHelper: Story = {
  args: { label: 'Email', helperText: 'Shown on invoices', size: 'md' },
};

export const Error: Story = {
  args: { label: 'Company', error: true, helperText: 'Enter a company name' },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Company')).toHaveAttribute('aria-invalid', 'true');
  },
};
