import '../styles/CritterInfo.css';
import { type Critter } from '../types/Critter';
import { isAvailableNow, isLeavingNextMonth } from '../tools/Availability';
import CatchToggle from './CatchToggle';

function CritterInfo({ critter, hemisphere, caught, onToggleCaught, compact = false }: {
    critter: Critter | null | undefined;
    hemisphere: 'northern' | 'southern';
    caught: boolean;
    onToggleCaught: () => void;
    compact?: boolean;
}) {
    if (!critter) {
        return <div className="critter-info"><p className="critter-info-empty">Select a critter to view details.</p></div>;
    }

    const schedule = critter[hemisphere];
    const currentWindow = schedule?.times_by_month[String(new Date().getMonth() + 1)];
    const available = schedule ? isAvailableNow(schedule.times_by_month) : false;
    const leavingSoon = schedule ? available && isLeavingNextMonth(schedule.times_by_month) : false;
    const facts = [
        { label: 'Location', value: critter.location },
        { label: 'Shadow', value: critter.shadow_size },
        { label: 'Hours', value: schedule ? currentWindow?.label ?? 'Out of season' : undefined },
        { label: 'Season', value: schedule?.months },
    ].filter(fact => fact.value);
    const prices = [
        { label: 'Nook', value: critter.sell_nook },
        ...(critter.sell_cj !== undefined ? [{ label: 'CJ', value: critter.sell_cj }] : []),
        ...(critter.sell_flick !== undefined ? [{ label: 'Flick', value: critter.sell_flick }] : []),
    ];

    return (
        <section className={"critter-info" + (compact ? " is-compact" : "")} aria-label={`${critter.name} details`}>
            <CatchToggle name={critter.name} caught={caught} onToggle={onToggleCaught} />
            {!compact && <img src={critter.render_url} alt={critter.name} className="critter-info-image" />}
            <h2 className="critter-info-name">{critter.name}</h2>
            <div className="info-body" role={compact ? 'region' : undefined} tabIndex={compact ? 0 : undefined} aria-label={compact ? `${critter.name} details, scroll for more` : undefined}>
                <span className={"info-availability" + (available ? " is-available" : "") + (leavingSoon ? " leaving-soon" : "")}>
                    <span aria-hidden="true" />
                    {leavingSoon ? 'Available now · Leaving soon' : available ? 'Available now' : 'Not available now'}
                </span>
                <dl className="info-prices">
                    {prices.map(price => (
                        <div className="info-price" key={price.label}>
                            <dt>{price.label}</dt>
                            <dd>{price.value.toLocaleString('en-US')} <span>Bells</span></dd>
                        </div>
                    ))}
                </dl>
                <dl className="info-facts">
                    {facts.map(fact => (
                        <div className="info-fact" key={fact.label}>
                            <dt>{fact.label}</dt>
                            <dd>{fact.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}

export default CritterInfo;
