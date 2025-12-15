import {Component} from "react"
import './search-panel.css'

class SearchPanel extends Component {
    constructor(props) {
        super(props)
        this.state = {
            term: ''
        }
    }

    onUpdateTerm = (e) => {
        const term = e.target.value
        this.setState({term: term})
        this.props.onUpdateTerm(term)
    }

    render () {
        return (
        <input
            type="text"
            className="form-control search-input"
            placeholder="Найти сотрудника"
            value={this.state.term}
            onChange={this.onUpdateTerm}/>
    )}

}

export default SearchPanel