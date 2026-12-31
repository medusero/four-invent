import { useState } from "preact/hooks";

export function App() {
    const [clicks, setClicks] = useState(0);

    return (
        <button
            type="button"
            onClick={() => {
                setClicks((prev) => prev + 1);
            }}
        >
            Ready: {clicks}
        </button>
    );
}
