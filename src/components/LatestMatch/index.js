import MatchCard from '../MatchCard'
import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails, recentMatches} = props
  const {
    date,
    venue,
    umpires,
    result,
    manOfTheMatch,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = latestMatchDetails

  return (
    <>
      <p className="latest-matches-heading">Latest Matches</p>
      <div className="latest-match-container">
        <div className="match-top-info-container">
          <div className="competing-team-info-container">
            <p className="competing-team">{competingTeam}</p>
            <p className="date">{date}</p>
            <p className="venue">{venue}</p>
            <p className="result">{result}</p>
          </div>
          <img
            src={competingTeamLogo}
            alt={`latest match ${competingTeam}`}
            className="competing-team-logo"
          />
        </div>
        <div className="match-bottom-info-container">
          <p className="match-bottom-info-heading">First Innings</p>
          <p className="match-bottom-info-texts">{firstInnings}</p>
          <p className="match-bottom-info-heading">Second Innings</p>
          <p className="match-bottom-info-texts">{secondInnings}</p>
          <p className="match-bottom-info-heading">Man Of The Match</p>
          <p className="match-bottom-info-texts">{manOfTheMatch}</p>
          <p className="match-bottom-info-heading">Umpires</p>
          <p className="match-bottom-info-texts">{umpires}</p>
        </div>
      </div>
      <ul className="recent-matches-list-container">
        {recentMatches.map(eachMatch => (
          <MatchCard key={eachMatch.id} matchDetails={eachMatch} />
        ))}
      </ul>
    </>
  )
}

export default LatestMatch
