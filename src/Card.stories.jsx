export default { title: "Components/Card" };

export const Default = {
  render: () => (
    <div className="demo-canvas">
      <section className="demo-card">
        <div className="demo-card__header">
          <h2 className="demo-card__title">Visual regression check</h2>
          <span className="demo-badge">Active</span>
        </div>
        <p className="demo-card__body">
          Captures every Storybook story in Chromium and checks pixel diffs against accepted baselines.
        </p>
        <button type="button" className="demo-btn demo-btn--primary">
          Open report
        </button>
      </section>
    </div>
  ),
};

export const Responsive = {
  parameters: {
    storydiff: {
      viewports: [375, 1024],
    },
  },
  render: () => (
    <div className="demo-canvas">
      <section className="demo-card">
        <div className="demo-card__header">
          <h2 className="demo-card__title">Responsive layout</h2>
          <span className="demo-badge">2 viewports</span>
        </div>
        <p className="demo-card__body">
          Captured at mobile and desktop widths using storydiff viewport parameters.
        </p>
      </section>
    </div>
  ),
};

export const MaskedRegion = {
  render: () => (
    <div className="demo-canvas">
      <section className="demo-card">
        <div className="demo-card__header">
          <h2 className="demo-card__title">Dynamic metadata</h2>
          <span className="demo-badge" data-storydiff="ignore">
            {new Date().toISOString().slice(0, 19)}
          </span>
        </div>
        <p className="demo-card__body">
          The timestamp badge is marked with data-storydiff="ignore" so changing clock text never causes a false diff.
        </p>
      </section>
    </div>
  ),
};
