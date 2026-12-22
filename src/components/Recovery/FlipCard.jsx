import { useId, useState } from 'react';
import { RotateCw } from 'lucide-react';

export default function FlipCard({ className, title, front, back, footer, accessory, delay = 0 }) {
    const [flipped, setFlipped] = useState(false);
    const backId = useId();

    function handlePointerEnter(event) {
        if (event.pointerType === 'mouse') setFlipped(true);
    }

    function handlePointerLeave(event) {
        if (event.pointerType === 'mouse') setFlipped(false);
    }

    return (
        <article
            className={`${className} recovery-flip-card recovery-reveal${flipped ? ' is-flipped' : ''}`}
            style={{ '--reveal-delay': `${delay}ms` }}
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
        >
            <div className="recovery-flip-inner">
                <div className="recovery-flip-face recovery-flip-front" aria-hidden={flipped}>
                    {front}
                </div>
                <div className="recovery-flip-face recovery-flip-back" id={backId} aria-hidden={!flipped}>
                    {back}
                </div>
            </div>
            <div className="recovery-flip-footer">
                {footer}
                <button
                    className="recovery-flip-toggle"
                    type="button"
                    aria-label={`${flipped ? 'Hide' : 'Show'} details for ${title}`}
                    aria-expanded={flipped}
                    aria-controls={backId}
                    onClick={() => setFlipped((current) => !current)}
                >
                    <RotateCw size={15} aria-hidden="true" />
                    {flipped ? 'Back' : 'Details'}
                </button>
            </div>
            {accessory}
        </article>
    );
}
