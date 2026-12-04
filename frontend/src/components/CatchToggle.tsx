import '../styles/CatchToggle.css';

function CatchToggle({ name, caught, onToggle }: {
    name: string;
    caught: boolean;
    onToggle: () => void;
}) {
    const label = `Mark ${name} as ${caught ? 'uncaught' : 'caught'}`;

    return (
        <button
            type="button"
            className={"catch-toggle" + (caught ? " is-caught" : "")}
            aria-label={label}
            aria-pressed={caught}
            title={label}
            onClick={onToggle}
        >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m6 12 4 4 8-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </button>
    );
}

export default CatchToggle;
