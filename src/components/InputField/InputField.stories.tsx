import type { Meta, StoryObj } from "@storybook/react";
import InputField from "./InputField";

const meta: Meta<typeof InputField> = {
  title: "UI Components/InputField",
  component: InputField,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["outlined", "filled", "ghost"],
    },
    size: {
      control: { type: "radio" },
      options: ["sm", "md", "lg"],
    },
    type: {
      control: { type: "select" },
      options: ["text", "password", "email", "number"],
    },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
    invalid: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  args: {
    id: "default-input",
    label: "Label",
    placeholder: "Enter text here...",
    helperText: "This is some helper text.",
  },
};

export const InvalidState: Story = {
  args: {
    id: "invalid-input",
    label: "Invalid Input",
    invalid: true,
    value: "wrong@email.com",
    errorMessage: "Please enter a valid email address.",
  },
};

export const Disabled: Story = {
  args: {
    id: "disabled-input",
    label: "Disabled Input",
    placeholder: "You cannot type here",
    disabled: true,
  },
};

export const Loading: Story = {
  args: {
    id: "loading-input",
    label: "Loading Data",
    loading: true,
  },
};

export const Password: Story = {
  args: {
    id: "password-input",
    label: "Password",
    type: "password",
    placeholder: "Enter your password",
  },
};

export const Clearable: Story = {
  args: {
    id: "clearable-input",
    label: "Clearable Field",
    clearable: true,
    value: "You can clear this text",
  },
};
