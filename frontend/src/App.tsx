import "./App.css";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

function App() {
  const [genre, setGenre] = useState("");
  const [character, setCharacter] = useState("");
  const [plot, setPlot] = useState("");
  const [story, setStory] = useState("");
  const [recreateStory, setRecreateStory] = useState(false);

  const handleCreateStory = async () => {
    try {
      const response = await fetch("//localhost:8000/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ genre, character, plot_twist: plot }),
      });
      const generatedStory = await response.json();
      setStory(generatedStory.story);
      setRecreateStory(true);
    } catch (error) {
      console.error("Error generating story:", error);
    }
  };

  const handleGenreChange = (event) => {
    setGenre(event.target.value);
  };

  const handleCharacterChange = (event) => {
    setCharacter(event.target.value);
  };

  const handlePlotChange = (event) => {
    setPlot(event.target.value);
  };

  const handleResetStory = () => {
    setStory("");
    setRecreateStory(false);
  };

  return (
    <>
      <div className="container">
        <h1 className="text-center">Story Teller</h1>
        <div className="row">
          <div className={story ? "col-md-6" : "col-md-12"}>
            <h2 className="text-center">Create Story</h2>
            <div className="mb-3">
              <label htmlFor="genre" className="form-label">
                Genre
              </label>
              <select
                className="form-select"
                id="genre"
                onChange={handleGenreChange}
              >
                <option value="action">Action</option>
                <option value="adventure">Adventure</option>
                <option value="fantasy">Fantasy</option>
                <option value="sci-fi">Sci-Fi</option>
                <option value="horror">Horror</option>
                <option value="romance">Romance</option>
                <option value="thriller">Thriller</option>
                <option value="comedy">Comedy</option>
              </select>
            </div>
            <div className="mb-3">
              <label htmlFor="character" className="form-label">
                Character
              </label>
              <select
                className="form-select"
                id="character"
                onChange={handleCharacterChange}
              >
                <option value="hero">Hero</option>
                <option value="villain">Villain</option>
                <option value="sidekick">Sidekick</option>
                <option value="love_interest">Love Interest</option>
                <option value="mentor">Mentor</option>
                <option value="antagonist">Antagonist</option>
                <option value="supporting_character">
                  Supporting Character
                </option>
              </select>
            </div>
            <div className="mb-3">
              <label htmlFor="plot_twist" className="form-label">
                Plot Twist
              </label>
              <textarea
                className="form-control"
                id="plot_twist"
                rows={3}
                onChange={handlePlotChange}
              ></textarea>
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              onClick={handleCreateStory}
            >
              {recreateStory ? "Recreate Story" : "Create Story"}
            </button>
            {story && (
              <button
                type="submit"
                className="btn btn-warning ms-4"
                onClick={handleResetStory}
              >
                Reset
              </button>
            )}
          </div>
          {story && (
            <div className="col-md-6">
              <h2>Story</h2>
              <ReactMarkdown>{story}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
