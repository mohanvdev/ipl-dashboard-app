import {Component} from 'react'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import LatestMatch from '../LatestMatch'

import './index.css'

class TeamMatches extends Component {
  state = {
    teamMatchesDetails: {},
    isLoading: true,
  }

  componentDidMount() {
    this.getTeamMatchesData()
  }

  getTeamMatchesData = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const teamMatchesData = await response.json()
    const updatedData = {
      teamBannerUrl: teamMatchesData.team_banner_url,
      latestMatchDetails: {
        id: teamMatchesData.latest_match_details.id,
        date: teamMatchesData.latest_match_details.date,
        venue: teamMatchesData.latest_match_details.venue,
        umpires: teamMatchesData.latest_match_details.umpires,
        result: teamMatchesData.latest_match_details.result,
        manOfTheMatch: teamMatchesData.latest_match_details.man_of_the_match,
        competingTeam: teamMatchesData.latest_match_details.competing_team,
        competingTeamLogo:
          teamMatchesData.latest_match_details.competing_team_logo,
        firstInnings: teamMatchesData.latest_match_details.first_innings,
        secondInnings: teamMatchesData.latest_match_details.second_innings,
        matchStatus: teamMatchesData.latest_match_details.match_status,
      },
      recentMatches: teamMatchesData.recent_matches.map(eachRecentMatches => ({
        id: eachRecentMatches.id,
        date: eachRecentMatches.date,
        venue: eachRecentMatches.venue,
        umpires: eachRecentMatches.umpires,
        result: eachRecentMatches.result,
        manOfTheMatch: eachRecentMatches.man_of_the_match,
        competingTeam: eachRecentMatches.competing_team,
        competingTeamLogo: eachRecentMatches.competing_team_logo,
        firstInnings: eachRecentMatches.first_innings,
        secondInnings: eachRecentMatches.second_innings,
        matchStatus: eachRecentMatches.match_status,
      })),
    }

    console.log(updatedData)

    this.setState({
      teamMatchesDetails: updatedData,
      isLoading: false,
      teamId: id,
    })
  }

  renderTeamMatchesDetails = () => {
    const {teamMatchesDetails, teamId} = this.state
    const {teamBannerUrl, latestMatchDetails} = teamMatchesDetails
    const {recentMatches} = teamMatchesDetails

    return (
      <div className={`team-matches-container ${teamId}`}>
        <img
          src={teamBannerUrl}
          alt="team banner"
          className="team-banner-url"
        />
        <LatestMatch
          latestMatchDetails={latestMatchDetails}
          recentMatches={recentMatches}
        />
      </div>
    )
  }

  render() {
    const {isLoading} = this.state
    if (isLoading) {
      return (
        <div data-testid="loader">
          <Loader type="Oval" color="#ffffff" height={50} width={50} />
        </div>
      )
    }

    return this.renderTeamMatchesDetails()
  }
}

export default TeamMatches
