import { useState } from 'react'

const Section = ({ title, children }) => (
	<section
		style={{
			border: '1px solid #ddd',
			padding: 12,
			borderRadius: 8,
			margin: '12px 0',
		}}
	>
		<h3 style={{ marginTop: 0 }}>{title}</h3>
		{children}
	</section>
)

export default function App() {
	const [message, setMessage] = useState('')
	const [coach, setCoach] = useState(null)
	const [answer, setAnswer] = useState('')
	const [locked, setLocked] = useState(true)

	const ask = async () => {
		const res = await fetch(`${import.meta.env.VITE_API_URL}/api/coach`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ message, strict: true }),
		})
    console.log(res)
		const json = await res.json()
		setCoach(json.data)
		setLocked(false)
	}

	const nextHint = () => {
		if (!answer.trim()) return alert('Please answer the checkpoint first.')
		setMessage(`Here is my answer: ${answer}. What should I try next?`)
		setAnswer('')
		setLocked(true)
	}

	return (
		<main
			style={{
				maxWidth: 820,
				margin: '24px auto',
				fontFamily: 'system-ui',
			}}
		>
			<h1>Coach</h1>
			<p>Paste the prompt. Coach will guide you—no full solutions.</p>
			<textarea
				rows={4}
				value={message}
				onChange={(e) => setMessage(e.target.value)}
				style={{ width: '100%' }}
			/>
			<button onClick={ask} style={{ marginTop: 8 }}>
				Ask Coach
			</button>

			{coach && (
				<>
        	<Section title="The Problem">
						{coach.explain?.map((s, i) => (
							<div key={i}>• {s}</div>
						))}
					</Section>
					<Section title="Plan">
						{coach.plan?.map((s, i) => (
							<div key={i}>• {s}</div>
						))}
					</Section>
					<Section title="Key Concepts">
						{coach.concepts?.map((s, i) => (
							<div key={i}>• {s}</div>
						))}
					</Section>
					<Section title="Pseudocode">
						{coach.pseudo?.map((s, i) => (
							<pre key={i}>{s}</pre>
						))}
					</Section>
					{coach.tinySnippet && (
						<Section title="Tiny Demo">
							<pre>{coach.tinySnippet}</pre>
						</Section>
					)}
					<Section title="Checkpoint">
						<p>{coach.checkpoint}</p>
						<input
							value={answer}
							onChange={(e) => setAnswer(e.target.value)}
							style={{ width: '100%' }}
						/>
						<button
							disabled={locked}
							onClick={nextHint}
							style={{ marginTop: 8 }}
						>
							Submit Answer → Get Next Hint
						</button>
					</Section>
				</>
			)}
		</main>
	)
}
