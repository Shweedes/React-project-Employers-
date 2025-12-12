import EmployersListItem from "../employers-list-item/employers-list-item.jsx";
import './employers-list.css'

const EmployersList = ({data}) => {

    const elements = data.map((item) => {
        return (
            <EmployersListItem{...item} />
        )
    })

    return (
        <ul className="app-list list-group">
            {elements}
        </ul>
    )
}

export default EmployersList