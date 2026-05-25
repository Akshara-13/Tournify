import './index.css'

const ListDetails=props=>{
    const {details}=props
    const {tournamentName,startDate,endDate,gameType,status}=details
    return(
        <li className='list-container'>
            <h1 className='list-heading'>{tournamentName}</h1>
            <p className='list-paragraph'>{gameType}</p>
            <p className='list-paragraph'>{startDate}</p>
            <p className='list-paragraph'>{endDate}</p>
            <p className='list-paragraph'>{status}</p>
        </li>
    )
}
export default ListDetails