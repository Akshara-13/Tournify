import {Component} from 'react'

import { ThreeDots } from 'react-loader-spinner'

import Header from '../Header'

import ListDetails from '../Tournamentdetails'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component{
    state={list:[],apiStatus:apiStatusConstants.initial,searchInput: '',}

    componentDidMount(){
        this.setState({apiStatus:apiStatusConstants.inProgress})
        this.getList()
    }

    getList=async()=>{
        const url="http://localhost:3001/dashboard/tournaments"
        const response=await fetch(url)
        const data=await response.json()
        const convertedData=data.map(each=>({
            tournamentId:each.tournament_id,
            tournamentName: each.tournament_name,
            gameType:each.game_type,
            startDate:each.start_date,
            endDate:each.end_date,
            status:each.status
        }))
        if(response.ok===true){
            this.setState({list:convertedData,apiStatus:apiStatusConstants.success})
        }
        else{this.setState({apiStatus:apiStatusConstants.failure})}
    }

    renderLoadingView = () => (
    <div className="home-loader-container">
       <ThreeDots
        height="50"
        width="50"
        color="#0b69ff"
   />
    </div>
    )
     renderFailureView=()=> (
    <div className="home-failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        className="home-failure-image"
        alt="failureImage"
      />
      <h1 className="home-failure-heading">
        Something went wrong,please try again
      </h1>
      <button
        onClick={this.onClickFailureButton}
        className="home-failure-button"
        type="button"
      >
        Retry
      </button>
    </div>
  )
  onChangeInput=event=>{
    this.setState({searchInput:event.target.value})
  }
  renderSuccessView=()=>{
    const {list,searchInput}=this.state
    const filteredData=list.filter(each=>each.tournamentName.toLowerCase().includes(searchInput.toLowerCase()))
    return(
        <div className='home-success-container'>
            <h1>Tournaments</h1>
            <input type="search" value={searchInput} onChange={this.onChangeInput} placeholder='Search'/>
            <ul className='home-unorder-list-container'>
                {filteredData.map(each=><ListDetails details={each} key={each.tournamentId}/>)}
            </ul>
        </div>
    )
  }



   apiResult = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case 'IN_PROGRESS':
        return this.renderLoadingView()
      case 'SUCCESS':
        return this.renderSuccessView()
      case 'FAILURE':
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="home-container">
        <Header/>
        <div className="home-result-container">{this.apiResult()}</div>
      </div>
    )
  }
}
export default Home