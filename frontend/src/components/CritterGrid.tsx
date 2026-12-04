import "./../styles/CritterGrid.css"
import { type Critter } from "../types/Critter.ts"
import CritterCard from "./CritterCard.tsx"
import MobileCritterCard from "./MobileCritterCard"
import { useIsMobile } from "../hooks/useIsMobile"

function CritterGrid({
    critters,
    caughtCritters,
    selected,
    hemisphere,
    showLocation = false,
    onToggleCaught,
    onToggleSelect}: {critters: Critter[], caughtCritters: Set<number>, selected: number, hemisphere: 'northern' | 'southern', showLocation?: boolean, onToggleCaught: (id: number) => void, onToggleSelect: (id: number) => void} ) {
        const isMobile = useIsMobile();
        const Card = isMobile ? MobileCritterCard : CritterCard;
        return (
            <div className="critter-grid">
                {critters.map((c) => (
                    <Card
                        key={c.id}
                        critter={c}
                        caught={caughtCritters.has(c.id)}
                        selected={selected === c.id}
                        hemisphere={hemisphere}
                        showLocation={showLocation}
                        onToggleCaught={() => onToggleCaught(c.id)}
                        onToggleSelect={() => onToggleSelect(c.id)}
                    />
                ))}
            </div>
        )

}
export default CritterGrid;
