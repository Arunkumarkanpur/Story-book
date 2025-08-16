import type { Meta, StoryObj } from "@storybook/react";
import { InputField } from "./InputField";
import { useState } from "react";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  argTypes: {
    variant: { control: "select", options: ["filled", "outlined", "ghost"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
};

export default meta;
type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  args: {
    label: "Username",
    placeholder: "Enter your username",
    variant: "outlined",
    size: "md",
  },
};

export const WithHelperText: Story = {
  args: {
    label: "Email",
    placeholder: "Enter email",
    helperText: "We will never share your email.",
  },
};

export const ErrorState: Story = {
  args: {
    label: "Password",
    type: "password",
    placeholder: "Enter password",
    errorMessage: "Password is too short",
    invalid: true,
  },
};

export const WithClearButton: Story = {
  render: () => {
    const [val, setVal] = useState("Hello");
    return (
      <InputField
        label="Search"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onClear={() => setVal("")}
      />
    );
  },
};
