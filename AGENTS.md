# Project architecture

- Keep the dashboard strategy panel as a composition of its empty state, header, and tab content components so presentation responsibilities remain independently maintainable.
- Own controlled strategy-tab state in StrategyPanelTabs so both tab clicks and the technical-analysis action select the same visible view.
- Normalize the react-plotly.js CommonJS default export at the chart boundary so the preview and production bundlers both receive a renderable React component.