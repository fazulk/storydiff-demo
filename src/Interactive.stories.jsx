import { useState } from "react";
import { expect, waitFor } from "storybook/test";

function TogglePanel() {
  const [enabled, setEnabled] = useState(false);
  return (
    <div className="demo-canvas">
      <button
        type="button"
        className="demo-btn demo-btn--primary"
        onClick={() => setEnabled((prev) => !prev)}
      >
        Toggle feature
      </button>
      <span className="demo-status" data-testid="toggle-status">
        {enabled ? "ENABLED" : "DISABLED"}
      </span>
    </div>
  );
}

export default { title: "Components/Interactive" };

export const PlayToggle = {
  render: () => <TogglePanel />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByTestId("toggle-status")).toHaveTextContent("DISABLED");
    await userEvent.click(canvas.getByRole("button", { name: "Toggle feature" }));
    await waitFor(() =>
      expect(canvas.getByTestId("toggle-status")).toHaveTextContent("ENABLED"),
    );
  },
};
