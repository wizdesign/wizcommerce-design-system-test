import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { WizButton } from './WizButton';

const meta = {
  component: WizButton,
  tags: ['ai-generated'],
} satisfies Meta<typeof WizButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { children: 'Place order', variant: 'black', size: 'md' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /place order/i })).toHaveTextContent('Place order');
  },
};

export const Text: Story = {
  args: { children: 'Save draft', variant: 'text', size: 'md' },
};

export const Loading: Story = {
  args: { children: 'Placing order…', loading: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /placing order/i })).toHaveAttribute('aria-busy', 'true');
  },
};

export const CssCheck: Story = {
  args: { children: 'Submit', variant: 'black', size: 'md' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: /submit/i });
    // WizButton.module.css sets .md { height: 40px } — fails if styles.css is missing.
    await expect(getComputedStyle(button).height).toBe('40px');
  },
};
