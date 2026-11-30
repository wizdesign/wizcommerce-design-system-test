import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { WizFilterDropdown } from './WizFilterDropdown';

const meta = {
  component: WizFilterDropdown,
  tags: ['ai-generated'],
} satisfies Meta<typeof WizFilterDropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = ['Under $50', '$50 – $100', 'Over $250'];

export const Closed: Story = {
  args: { label: 'Price', options },
};

export const Selected: Story = {
  args: { label: 'Price', options, value: 'Under $50', selected: true },
};

export const Open: Story = {
  args: { label: 'Price', options, open: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toHaveAttribute('aria-expanded', 'true');
    await expect(await canvas.findByRole('listbox')).toBeVisible();
  },
};
