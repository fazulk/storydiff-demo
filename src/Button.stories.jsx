export default { title: "Components/Button" };

export const Primary = {
  render: () => (
    <div className="demo-canvas">
      <button
        type="button"
        className="demo-btn demo-btn--primary"
        data-testid="button-primary"
        style={{
          backgroundImage: "linear-gradient(#ffffff, #ffffff)",
          backgroundSize: "1px 1px",
          backgroundPosition: "8px 8px",
          backgroundRepeat: "no-repeat",
        }}
      >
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
