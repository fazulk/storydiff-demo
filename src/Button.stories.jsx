export default { title: "Components/Button" };

export const Primary = {
  render: () => (
    <div className="demo-canvas">
      <button type="button" className="demo-btn demo-btn--primary" data-testid="button-primary">
        Deploy release
      </button>
    </div>
  ),
};

export const Secondary = {
  render: () => (
    <div className="demo-canvas">
      <button type="button" className="demo-btn demo-btn--secondary" data-testid="button-secondary">
        View details
      </button>
    </div>
  ),
};

export const Danger = {
  render: () => (
    <div className="demo-canvas">
      <button type="button" className="demo-btn demo-btn--danger" data-testid="button-danger">
        Delete workspace
      </button>
    </div>
  ),
};
