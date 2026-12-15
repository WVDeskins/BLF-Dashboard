// Minimal stand-in for the Claude Design runtime base class.
// The React wrapper (components/ScanSummary.jsx) wires setState to a re-render.
export default class DCLogic {
  constructor() {
    this.state = {};
    this.props = {};
    this._rerender = null;
  }
  setState(patch) {
    this.state = Object.assign({}, this.state, typeof patch === 'function' ? patch(this.state, this.props) : patch);
    if (this._rerender) this._rerender();
  }
}
