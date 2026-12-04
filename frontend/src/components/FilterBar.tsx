import './../styles/FilterBar.css'
import { useHemisphere } from '../context/HemisphereContext'
import type { ReactNode } from 'react'

function FilterBar({
    showAvailabilityOnly,
    showUncaughtOnly,
    onToggleAvailable,
    onToggleCaught,
    onHemisphereChange,
    children,
 }:
    {
        showAvailabilityOnly: boolean,
        showUncaughtOnly: boolean,
        onToggleAvailable: () => void,
        onToggleCaught: () => void,
        onHemisphereChange?: () => void,
        children?: ReactNode
    }
) {
    const { hemisphere, toggleHemisphere } = useHemisphere();

    const changeHemisphere = () => {
        toggleHemisphere();
        onHemisphereChange?.();
    };

    return (
        <div className="filter-bar">
            <span className="filter-label-text">Show</span>
                <button className={"filter-pill" + (showAvailabilityOnly ? " on-green" : "")}
                    onClick={onToggleAvailable}>
                    Available Now
                </button>
                <button className={"filter-pill" + (showUncaughtOnly ? " on-green" : "")}
                    onClick={onToggleCaught}>
                    Uncaught Only
                </button>
            <span className="filter-divider" />
            <span className="filter-label-text">Hemisphere</span>
                <button className={"filter-pill" + (hemisphere === 'northern' ? " on-green" : "")}
                    onClick={() => hemisphere !== 'northern' && changeHemisphere()}>
                    N
                </button>
                <button className={"filter-pill" + (hemisphere === 'southern' ? " on-green" : "")}
                    onClick={() => hemisphere !== 'southern' && changeHemisphere()}>
                    S
                </button>
            {children && (
                <>
                    <span className="filter-divider" />
                    {children}
                </>
            )}
        </div>
    )
}
export default FilterBar;
