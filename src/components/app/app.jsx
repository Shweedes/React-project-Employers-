import {Component} from "react";
import './app.css'
import AppInfo from "../app-info/app-info.jsx";
import SearchPanel from "../search-panel/search-panel.jsx";
import AppFilter from "../app-filter/app-filter.jsx";
import EmployersList from "../employers-list/employers-list.jsx";
import EmployersAddForm from "../employer-add-form/employers-add-form.jsx";

class App extends Component {

    constructor(props) {
        super(props);
        this.state = {
            data: [
                {name: 'Alex', salary: 800, increase: true, id: 1},
                {name: 'Vanya', salary:900, increase: false, id: 2},
                {name: 'Anton', salary: 700, increase: true, id: 3}
            ],
            maxId: 4
        }
    }

    deleteItem = (id) => {
        this.setState(({data}) => {

            const newArray = data.filter(item => item.id !== id);

            return {
                data: newArray
            }
        })
    }

    addItem = (name, salary) => {
        this.setState(({data, maxId}) => {

            const newItem = {
                name: name,
                salary: salary,
                increase: false,
                id: maxId
            }


            return {
                data: [...data, newItem],
                maxId: maxId + 1
            }
        })
    }

    render() {
        return (
            <div className="app">
                <AppInfo/>

                <div className="search-panel">
                    <SearchPanel/>
                    <AppFilter/>
                </div>

                <EmployersList data={this.state.data} onDelete={this.deleteItem}/>
                <EmployersAddForm onAdd={this.addItem}/>
            </div>
        )
    }
}

export default App