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
                {name: 'Alex', salary: 800, increase: true, rise: true, id: 1},
                {name: 'Vanya', salary:900, increase: false, rise: false, id: 2},
                {name: 'Anton', salary: 700, increase: true, rise: false, id: 3}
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
                rise: false,
                id: maxId
            }


            return {
                data: [...data, newItem],
                maxId: maxId + 1
            }
        })
    }

    // onToggleIncrease = (id) => {
    //     // this.setState(({data}) => {
    //     //     const index = data.findIndex(item => item.id === id)
    //     //
    //     //     const old = data[index]
    //     //     const newItem = {...old, increase: !old.increase}
    //     //     const newArray = [...data.slice(0, index), newItem, ...data.slice(index + 1)]
    //     //
    //     //     return {
    //     //         data: newArray
    //     //     }
    //     // })
    //
    //     this.setState(({data}) => ({
    //         data: data.map((item) => {
    //             if(item.id === id) {
    //                 return {...item, increase: !item.increase};
    //             }
    //
    //             return item
    //         })
    //     }))
    // }
    //
    // onToggleRise = (id) => {
    //     this.setState(({data}) => ({
    //         data: data.map((item) => {
    //             if(item.id === id) {
    //                 return {...item, rise: !item.rise};
    //             }
    //
    //             return item
    //         })
    //     }))
    // }

    onToggleProp = (id, prop) => {
        this.setState(({data}) => ({
            data: data.map((item) => {
                if(item.id === id) {
                    return {...item, [prop]: !item[prop]};
                }

                return item
            })
        }))
    }


    render() {
        return (
            <div className="app">
                <AppInfo countEmplIncrease={this.state.data.filter(item => item.increase).length}
                         countEmpl={this.state.data.length} />

                <div className="search-panel">
                    <SearchPanel/>
                    <AppFilter/>
                </div> rise: false

                <EmployersList data={this.state.data} onDelete={this.deleteItem}
                               onToggleProp={this.onToggleProp}/>
                <EmployersAddForm onAdd={this.addItem}/>
            </div>
        )
    }
}

export default App