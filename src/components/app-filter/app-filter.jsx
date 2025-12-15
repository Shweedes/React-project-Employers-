import {Component} from 'react'
import './app-filter.css'

class AppFilter extends Component {
    constructor(props) {
        super(props)
    }

    buttonsData = [
        {name: 'all', label: 'Все сотрудники'},
        {name: 'up', label: 'Все на повышение'},
        {name: 'salary', label: 'Зарплата > 1000$'},
    ]

    render () {
        const {filter, onUpdateAttribute} = this.props

        const buttons = this.buttonsData.map(({name, label}) => {
            const active = filter === name
            const classBtn = active ? "btn btn-outline-light active" : "btn btn-outline-light"

            return (
                <button key={name} className={classBtn} type="button" data-filter={'all'} onClick={() => onUpdateAttribute(name)}>
                    {label}
                </button>
            )
        })

        return (
            <div className="btn-group">
                {buttons}
            </div>
        )
    }

}

export default AppFilter