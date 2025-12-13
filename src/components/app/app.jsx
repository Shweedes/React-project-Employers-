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
            ]
        }
    }

    deleteItem = (id) => {
        this.setState(({data}) => {
            const index = data.findIndex(item => item.id === id);

            // const before = data.slice(0, index)
            // const after = data.slice(index + 1);
            //
            // const newArray = [...before, ...after]

            const newArray = data.filter(item => item.id !== id);

            return{
                data: newArray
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
                <EmployersAddForm/>
            </div>
        )
    }
}

export default App