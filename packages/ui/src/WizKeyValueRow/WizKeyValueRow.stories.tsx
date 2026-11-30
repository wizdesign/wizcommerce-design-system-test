import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { WizKeyValueRow } from './WizKeyValueRow';

const meta = {
  component: WizKeyValueRow,
  tags: ['ai-generated'],
  render: (args) => (
    <dl>
      <WizKeyValueRow {...args} />
    </dl>
  ),
} satisfies Meta<typeof WizKeyValueRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: 'Subtotal', value: '$1,240.00' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('$1,240.00')).toBeVisible();
  },
};

export const Total: Story = {
  args: { label: 'Total', value: '$1,374.80' },
};
