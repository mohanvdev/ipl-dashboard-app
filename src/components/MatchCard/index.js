import './index.css'

const MatchCard = props => {
  const {matchDetails} = props
  const {competingTeamLogo, competingTeam, result, matchStatus} = matchDetails
  const matchStatusBg =
    matchStatus === 'Won' ? 'won-status-bg' : 'lost-status-bg'
  return (
    <li className="match-item">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="recent-competing-team-logo"
      />
      <p className="competing-team">{competingTeam}</p>
      <p className="result">{result}</p>
      <p className={`match-status ${matchStatusBg}`}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
