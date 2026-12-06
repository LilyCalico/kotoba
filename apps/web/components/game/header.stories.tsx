import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, screen } from "storybook/test";
import { Header } from "@/components/game/header";
import { storyLocale } from "@/lib/i18n/story-locale";

const meta = {
  title: "Game/Header",
  component: Header,
  args: { onGiveUp: fn() },
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Header>;

export default meta;

type Story = StoryObj<typeof meta>;

/** ワードマークは同じ言語のスタート画面へのリンク。 */
export const Default: Story = {
  play: async ({ globals }) => {
    await expect(screen.getByRole("link", { name: "kotoba" })).toHaveAttribute("href", `/${storyLocale(globals)}`);
  },
};

/** ゲームの終了後。Give up ボタンを消し、高さは保つ。 */
export const Finished: Story = {
  args: { onGiveUp: undefined },
};
