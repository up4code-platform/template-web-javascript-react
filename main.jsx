import { useState } from "react"
import { createRoot } from "react-dom/client"

function App() {
	const [clicks, setClicks] = useState(0)
	return (
		<div style={{ cursor: "pointer", fontSize: 32 }} onClick={() => setClicks(clicks + 1)}>
			You clicked {clicks} times
		</div>
	)
}

createRoot(document.getElementById("root")).render(<App />)
