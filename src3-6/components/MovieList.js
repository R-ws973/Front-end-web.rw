function MovieList() {
    const movies = [
        { title: "마션", genre: "SF", rating: 8.7},
        { title: "인터스텔라", genre: "SF", rating: 9.1},
        { title: "프로젝트 헤일메리", genre: "SF", rating: 9.1}
    ];

    return (
        <section id="movies">
            <h2>🎥 인기 영화</h2>
            <ul>
                {movies.map((movie, index) => (
                    <li key={index}>
                        {movie.title} / {movie.genre} / {movie.rating} / {movie.rating >= 8.7 ? "추천" : "일반"}
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default MovieList;