import CritterGrid from "../components/CritterGrid.tsx"
import FilterBar from "../components/FilterBar"
import LocationFilter from "../components/LocationFilter"
import CritterInfo from "../components/CritterInfo.tsx"
import { isAvailableNow } from "../tools/Availability.ts"
import { useCritters } from "../hooks/useCritters"
import { useCatches } from "../context/CatchContext"
import { useHemisphere } from "../context/HemisphereContext"
import { useState, useMemo } from "react"
import { useIsMobile } from "../hooks/useIsMobile"

function Fish() {
    const { critters: fish, loading, error } = useCritters("fish");
    const { isCaught, toggleCaught } = useCatches();
    const { hemisphere } = useHemisphere();
    const [showAvailabilityOnly, setShowAvailabilityOnly] = useState(false);
    const [showUncaughtOnly, setShowUncaughtOnly] = useState(false);
    const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
    const [selectFish, setSelectFish] = useState<number | null>(null);
    const [exitingId, setExitingId] = useState<number | null>(null);
    const isMobile = useIsMobile();

    const clearSelection = () => {
        setSelectFish(null);
        setExitingId(null);
    };

    const toggleSelectFish = (id: number) => {
        if (selectFish === id) {
            setExitingId(isMobile ? null : id);
            setSelectFish(null);
        } else {
            setExitingId(null);
            setSelectFish(id);
        }
    };

    const displayId = selectFish ?? exitingId;
    const isExiting = selectFish === null && exitingId !== null;

    const caughtSet = useMemo(
        () => new Set(fish.filter(f => isCaught('fish', f.id)).map(f => f.id)),
        [fish, isCaught]
    );

    const locations = useMemo(
        () => [...new Set(fish.map(f => f.location).filter((location): location is string => Boolean(location)))]
            .sort((a, b) => a.localeCompare(b)),
        [fish]
    );

    const filteredFish = useMemo(() => {
        return fish.filter(f => {
            const times = f[hemisphere]?.times_by_month;
            if (showAvailabilityOnly && (!times || !isAvailableNow(times))) return false;
            if (showUncaughtOnly && isCaught('fish', f.id)) return false;
            if (selectedLocations.length > 0 && (!f.location || !selectedLocations.includes(f.location))) return false;
            return true;
        });
    }, [fish, hemisphere, showAvailabilityOnly, showUncaughtOnly, selectedLocations, isCaught]);

    const displayedFish = filteredFish.find(f => f.id === displayId);

    if (loading) return <p className="page-status">Loading fish...</p>;
    if (error) return <p className="page-status error">Couldn't load fish: {error}</p>;

    return (
        <>
            <FilterBar
                showAvailabilityOnly={showAvailabilityOnly}
                showUncaughtOnly={showUncaughtOnly}
                onToggleAvailable={() => {
                    setShowAvailabilityOnly(!showAvailabilityOnly);
                    clearSelection();
                }}
                onToggleCaught={() => {
                    setShowUncaughtOnly(!showUncaughtOnly);
                    clearSelection();
                }}
                onHemisphereChange={clearSelection}
            >
                <LocationFilter
                    locations={locations}
                    selectedLocations={selectedLocations}
                    onChange={locations => {
                        setSelectedLocations(locations);
                        clearSelection();
                    }}
                />
            </FilterBar>
            <div className={"fish-content" + (displayedFish ? " has-selection" : "")}>
                <CritterGrid
                    critters={filteredFish}
                    caughtCritters={caughtSet}
                    selected={selectFish ?? -1}
                    hemisphere={hemisphere}
                    showLocation
                    onToggleSelect={toggleSelectFish}
                    onToggleCaught={id => toggleCaught('fish', id)}
                />
                {!isMobile && displayedFish && displayId !== null && (
                    <div
                        className={"critter-info-wrapper" + (isExiting ? " is-exiting" : "")}
                        onAnimationEnd={() => { if (isExiting) setExitingId(null); }}
                    >
                        <CritterInfo
                            critter={displayedFish}
                            hemisphere={hemisphere}
                            caught={isCaught('fish', displayId)}
                            onToggleCaught={() => toggleCaught('fish', displayId)}
                        />
                    </div>
                )}
            </div>
            {filteredFish.length === 0 && (
                <p className="page-status" role="status">No fish match your filters. Try another location or clear a filter.</p>
            )}
        </>
    )
}
export default Fish
