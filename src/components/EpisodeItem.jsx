function EpisodeItem(props) {
  let votes = 0;

  const addVote = () => {
    votes = votes + 1;
    console.log(props.title, votes);
  };

  return (
    <li className="episode">
      <span className="episode__title">{props.title}</span>
      <span className="episode__info">
        <span className="episode__rating">★ {props.rating}</span> · {props.duration} דק'
      </span>
      <button className="episode__vote" onClick={addVote}>
        👍 {votes}
      </button>
    </li>
  );
}

export default EpisodeItem;