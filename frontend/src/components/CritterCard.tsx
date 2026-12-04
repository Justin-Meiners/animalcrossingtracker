import "./../styles/CritterCard.css"
import { isAvailableNow, isLeavingNextMonth } from '../tools/Availability.ts';
import { type Critter } from '../types/Critter.ts';
import CatchToggle from './CatchToggle';
function CritterCard( { critter, caught, selected, hemisphere, showLocation = false, onToggleSelect, onToggleCaught }: { critter: Critter, caught: boolean, selected: boolean, hemisphere: 'northern' | 'southern', showLocation?: boolean, onToggleSelect: () => void, onToggleCaught: () => void } ) {
    const times = critter[hemisphere]?.times_by_month ?? critter.northern.times_by_month;
    const available = isAvailableNow(times);
    const leavingSoon = available && isLeavingNextMonth(times);
    const locationGroup = critter.location?.split(' (')[0].toLowerCase();

    return (
        <div className={"critter-card" + (selected ? " selected" : (caught ? " caught" : "") + (!available ? " unavailable" : ""))}>
            <CatchToggle name={critter.name} caught={caught} onToggle={onToggleCaught} />
            <button
                type="button"
                className="critter-card-select"
                aria-label={`View details for ${critter.name}${leavingSoon ? ', leaving at the end of this month' : ''}`}
                aria-expanded={selected}
                onClick={onToggleSelect}
            >
                {available && (
                    <span
                        className={"available-dot" + (leavingSoon ? " leaving-soon" : "")}
                        title={leavingSoon ? 'Available now; leaving at the end of this month' : 'Available now'}
                    />
                )}
                <img src={critter.image_url} alt={critter.name} className="critter-image" />
                <span className="critter-name">{critter.name}</span>
                {showLocation && critter.location && (
                    <span className={"critter-location location-" + locationGroup}>
                        <span className="critter-location-dot" aria-hidden="true" />
                        {critter.location}
                    </span>
                )}
                <span className="critter-price">{critter.sell_nook}<img src="https://dodo.ac/np/images/1/1e/99k_Bells_NH_Inv_Icon.png" alt="Bells" className="bell-icon" /></span>
            </button>
        </div>
    )
}

export default CritterCard;
