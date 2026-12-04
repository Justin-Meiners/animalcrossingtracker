import { useEffect, useRef } from 'react';

function LocationFilter({ locations, selectedLocations, onChange }: {
    locations: string[];
    selectedLocations: string[];
    onChange: (locations: string[]) => void;
}) {
    const dropdownRef = useRef<HTMLDetailsElement>(null);
    const summaryRef = useRef<HTMLElement>(null);
    const selectionLabel = selectedLocations.length === 0
        ? 'All locations'
        : selectedLocations.length === 1
            ? selectedLocations[0]
            : `${selectedLocations.length} selected`;

    useEffect(() => {
        const closeOutside = (event: PointerEvent) => {
            if (event.target instanceof Node && !dropdownRef.current?.contains(event.target)) {
                dropdownRef.current?.removeAttribute('open');
            }
        };
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && dropdownRef.current?.open) {
                dropdownRef.current.removeAttribute('open');
                summaryRef.current?.focus();
            }
        };

        document.addEventListener('pointerdown', closeOutside);
        document.addEventListener('keydown', closeOnEscape);
        return () => {
            document.removeEventListener('pointerdown', closeOutside);
            document.removeEventListener('keydown', closeOnEscape);
        };
    }, []);

    const toggleLocation = (location: string) => {
        onChange(selectedLocations.includes(location)
            ? selectedLocations.filter(selected => selected !== location)
            : [...selectedLocations, location]);
    };

    return (
        <details
            className="location-filter"
            ref={dropdownRef}
            onBlur={event => {
                if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
                    event.currentTarget.removeAttribute('open');
                }
            }}
        >
            <summary
                ref={summaryRef}
                className={"filter-pill location-trigger" + (selectedLocations.length > 0 ? " on-green" : "")}
            >
                <span>Location: {selectionLabel}</span>
                <span className="location-chevron" aria-hidden="true" />
            </summary>
            <div className="location-dropdown">
                <fieldset className="location-options">
                    <legend className="filter-label-text">Fish locations</legend>
                    {locations.map(location => (
                        <label className="location-option" key={location}>
                            <input
                                type="checkbox"
                                checked={selectedLocations.includes(location)}
                                onChange={() => toggleLocation(location)}
                            />
                            <span>{location}</span>
                        </label>
                    ))}
                </fieldset>
                <button
                    type="button"
                    className="filter-pill location-clear"
                    disabled={selectedLocations.length === 0}
                    onClick={() => onChange([])}
                >
                    Clear locations
                </button>
            </div>
        </details>
    );
}

export default LocationFilter;
