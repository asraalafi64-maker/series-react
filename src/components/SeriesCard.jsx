function SeriesCard({
    title,
    genre,
    startYear,
    creator,
    ended,
    nextYear,
    seasons
}) {
    return (
        <article className="series-card">
            <div className="series-cardtop">
                <h2 className="series-cardtitle">{title}</h2>

                {ended ? (
                    <span className="badge badge--ended">
                        הסתיימה
                    </span>
                ) : (
                    <span className="badge badge--running">
                        משודרת
                    </span>
                )}
            </div>

            <p className="series-cardmeta">
                {genre} · {startYear} · {creator}
            </p>

            <p className="series-cardmeta">
                {seasons.length > 0
                    ? `${seasons.length} עונות`
                    : "עוד אין עונות"}
            </p>

            {nextYear !== undefined && (
                <p className="series-card__next">
                    עונה חדשה ב־{nextYear}
                </p>
            )}
        </article>
    );
}

export default SeriesCard;