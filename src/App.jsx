import Header from "./components/Header";
import SeriesCard from "./components/SeriesCard";
import { platform, series } from "./data/series";

function App() {
    return (
        <>
            <Header 
              platform={platform}
              count={series.length} 
              />
              <main>
                <SeriesCard
                    title="Code Red"
                    genre="Thriller"
                    startYear={2020}
                    creator="Noam Shalev"
                    ended={true}
                    nextYear={undefined}
                    seasons={[1, 2, 3]}
                />
            </main>
        </>
    );
}

export default App;