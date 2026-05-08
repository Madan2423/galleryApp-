import "./destinationItem.css"

const DestinationItem = (props) => {
    const {detailsDI} = props 
    const {name,imgUrl} = detailsDI
    return(
        <li className="list">
            <img src={imgUrl} className="img1" alt={name}/>
            <p>{name}</p>
        </li>
    )
}

export default DestinationItem