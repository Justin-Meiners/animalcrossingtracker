import { Link } from 'react-router-dom'
import { useCritters } from '../hooks/useCritters'
import { useHemisphere } from '../context/HemisphereContext'
import { useCatches } from '../context/CatchContext'
import { useAuth } from '../auth/AuthContext'
import { isAvailableNow } from '../tools/Availability'
import '../styles/Home.css'

function Home() {
    const { hemisphere } = useHemisphere();
    const { username, loading: authLoading } = useAuth();
    const { isCaught } = useCatches();
    const fish = useCritters('fish');
    const bugs = useCritters('bug');
    const sea = useCritters('sea');
    const categories = [
        { type: 'fish', label: 'Fish', path: '/fish', ...fish },
        { type: 'bug', label: 'Bugs', path: '/bugs', ...bugs },
        { type: 'sea', label: 'Sea creatures', path: '/sea', ...sea },
    ] as const;
    const progress = categories.map(category => ({
        ...category,
        caught: category.critters.filter(c => isCaught(category.type, c.id)).length,
        available: category.critters.filter(c => isAvailableNow(c[hemisphere]?.times_by_month ?? c.northern.times_by_month)).length,
    }));
    const loading = authLoading || categories.some(c => c.loading);
    const error = categories.some(c => c.error);
    const total = progress.reduce((sum, c) => sum + c.critters.length, 0);
    const caught = progress.reduce((sum, c) => sum + c.caught, 0);

    return (
        <main className="home">
            <div className="home-main">
                <section className="hero">
                    <h1 className="hero-title">Welcome to Critter Tracker!</h1>
                    <p className="hero-sub">
                        Track your critterpedia and see what you still have to catch! Make sure to sign in to save your progress!
                    </p>
                    <div className="hero-actions">
                        <Link to="/fish" className="hero-btn blue">Browse fish</Link>
                        <Link to="/bugs" className="hero-btn green">Browse bugs</Link>
                        <Link to="/sea" className="hero-btn teal">Browse sea creatures</Link>
                    </div>
                </section>

                <section className="availability" aria-labelledby="availability-title">
                    <div className="availability-heading">
                        <h2 id="availability-title">Available now</h2>
                        <span>{hemisphere === 'northern' ? 'Northern' : 'Southern'} hemisphere</span>
                    </div>
                    <div className="stat-row">
                        {progress.map(category => (
                            <Link to={category.path} className="stat-card" key={category.type}>
                                <span className="stat-number">{category.loading ? '...' : category.error ? 'Unavailable' : category.available}</span>
                                <span className="stat-label">{category.label}</span>
                                <span className="stat-link">Explore collection</span>
                            </Link>
                        ))}
                    </div>
                    <p className="availability-note">Availability follows your hemisphere and local time.</p>
                </section>
            </div>

            <aside className="progress-panel" aria-labelledby="progress-title">
                <p className="home-eyebrow">Your Critterpedia</p>
                <h2 id="progress-title">Collection progress</h2>
                <div className="account-status">
                    {authLoading ? <p>Checking account status...</p> : username ? (
                        <><span className="account-badge">Signed in</span><p className="account-name">{username}</p><p>Track your collection and see what you still have to catch.</p></>
                    ) : (
                        <><span className="account-badge guest">Guest collection</span><p>Your progress will not be saved to an account unless you sign in. Guest catches will be lost if you close the browser.</p><Link to="/login" className="account-link">Sign in or create an account</Link></>
                    )}
                </div>
                <div className="collection-summary" aria-live="polite">
                    {loading ? <p>Loading your collection...</p> : error ? <p>Some collection data could not be loaded. Refresh the page to try again.</p> : (
                        <><div><strong>{caught}</strong><span> / {total} caught</span></div><p>{total > 0 && caught === total ? 'Collection complete. Every critter accounted for!' : `${total - caught} more to discover`}</p></>
                    )}
                </div>
                <div className="category-progress-list">
                    {progress.map(category => {
                        const ready = !authLoading && !category.loading && !category.error;
                        const percent = category.critters.length ? Math.round(category.caught / category.critters.length * 100) : 0;
                        return (
                            <div className={`category-progress ${category.type}`} key={category.type}>
                                <div className="progress-label"><Link to={category.path} id={`progress-${category.type}`}>{category.label}</Link><span>{ready ? `${percent}%` : category.error ? 'Unavailable' : 'Loading...'}</span></div>
                                {ready ? <progress aria-labelledby={`progress-${category.type}`} value={category.caught} max={category.critters.length || 1} /> : <div className="progress-placeholder" />}
                                <p>{ready ? `${category.caught} of ${category.critters.length} caught` : 'Collection data pending'}</p>
                            </div>
                        );
                    })}
                </div>
                <p className="progress-tip">Mark critters as caught while browsing to update your progress.</p>
            </aside>
        </main>
    );
}

export default Home;
