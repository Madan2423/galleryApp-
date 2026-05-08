import {Component} from "react"
import DestinationItem from "./destinationItem"
import "./destinationSearch.css"


class DestinationSearch extends Component {
    state = {searchInput : ""}

    onChangeInput = event => {
        this.setState({
            searchInput : event.target.value
        })
    }

    render() {
        const {searchInput} = this.state
        const {destinationsList} = this.props
        const filterList = destinationsList.filter(each => each.name.toLowerCase().includes(searchInput.toLowerCase()))
        return(
            <div className="outter">
                <div className="inner">
                    <h1>Destination Search</h1>
                    <div className="inputSection">
                        <input className="input" type="search" value={searchInput} onChange={this.onChangeInput} placeholder="Search"/>
                        <img src="https://assets.ccbp.in/frontend/react-js/destinations-search-icon-img.png" className="img" alt="search icon"/>
                    </div>
                    <ul className="unorder">
                        {filterList.map(each => 
                            <DestinationItem detailsDI={each} key={each.id}/>
                        )}
                    </ul>
                </div>
            </div>
        )
    }
}

export default DestinationSearch