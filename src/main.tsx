import { render } from "preact";
import { App } from "./App";

const container = document.querySelector("#root");

if (!container) {
    throw new Error("Missing #root element in index.html");
}

render(<App />, container);
