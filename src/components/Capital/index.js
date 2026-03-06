import {Component} from 'react'
import './index.css'

const countryAndCapitalsList = [
  {
    id: 'NEW_DELHI',
    capitalDisplayText: 'New Delhi',
    country: 'India',
  },
  {
    id: 'LONDON',
    capitalDisplayText: 'London',
    country: 'United Kingdom',
  },
  {
    id: 'PARIS',
    capitalDisplayText: 'Paris',
    country: 'France',
  },
  {
    id: 'KATHMANDU',
    capitalDisplayText: 'Kathmandu',
    country: 'Nepal',
  },
  {
    id: 'HELSINKI',
    capitalDisplayText: 'Helsinki',
    country: 'Finland',
  },
]

class Capital extends Component {
  state = {
    activeId: countryAndCapitalsList[0].id,
  }

  onChangeCapital = event => {
    this.setState({activeId: event.target.value})
  }

  render() {
    const {activeId} = this.state
    const activeCountry = countryAndCapitalsList.find(
      eachCountry => eachCountry.id === activeId,
    )

    return (
      <div className="Capital-container">
        <div className="countries-card">
          <h1 className="main-heading">Countries And Capitals</h1>
          <div className="section-container">
            <select
              value={activeId}
              onChange={this.onChangeCapital}
              className="select"
            >
              {countryAndCapitalsList.map(eachCountry => (
                <option key={eachCountry.id} value={eachCountry.id}>
                  {eachCountry.capitalDisplayText}
                </option>
              ))}
            </select>
            <p>is capital of which country?</p>
          </div>
          <h1>{activeCountry.country}</h1>
        </div>
      </div>
    )
  }
}

export default Capital
