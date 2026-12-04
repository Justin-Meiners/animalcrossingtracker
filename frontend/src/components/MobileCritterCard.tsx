import { useEffect, useRef, useState, type ComponentProps } from 'react';
import CritterCard from './CritterCard';
import CritterInfo from './CritterInfo';
import '../styles/MobileCritterCard.css';

type MobileCritterCardProps = ComponentProps<typeof CritterCard>;

function MobileCritterCard({ onToggleCaught, ...props }: MobileCritterCardProps) {
    const { critter, selected, hemisphere, caught, onToggleSelect } = props;
    const [hasOpened, setHasOpened] = useState(selected);
    const frontRef = useRef<HTMLDivElement>(null);
    const backButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (selected) backButtonRef.current?.focus({ preventScroll: true });
    }, [selected]);

    const flipBack = () => {
        onToggleSelect();
        requestAnimationFrame(() => {
            frontRef.current?.querySelector<HTMLElement>('.critter-card-select')?.focus({ preventScroll: true });
        });
    };

    return (
        <div className={"mobile-critter-card" + (selected ? " is-flipped" : "")}>
            <div className="mobile-card-inner">
                <div className="mobile-card-front" ref={frontRef} inert={selected} aria-hidden={selected}>
                    <CritterCard
                        {...props}
                        onToggleCaught={onToggleCaught}
                        onToggleSelect={() => {
                            setHasOpened(true);
                            onToggleSelect();
                        }}
                    />
                </div>
                <div
                    className="mobile-card-back"
                    inert={!selected}
                    aria-hidden={!selected}
                    onClick={event => {
                        if (event.target instanceof Element && event.target.closest('button')) return;
                        flipBack();
                    }}
                    onKeyDown={event => {
                        if (event.key === 'Escape') {
                            event.stopPropagation();
                            flipBack();
                        }
                    }}
                >
                    {hasOpened && (
                        <>
                            <button
                                ref={backButtonRef}
                                type="button"
                                className="mobile-card-return"
                                aria-label={`Flip ${critter.name} back`}
                                onClick={flipBack}
                            />
                            <CritterInfo
                                critter={critter}
                                hemisphere={hemisphere}
                                caught={caught}
                                onToggleCaught={onToggleCaught}
                                compact
                            />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default MobileCritterCard;
