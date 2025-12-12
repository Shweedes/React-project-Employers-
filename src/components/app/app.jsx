import './app.css'
import AppInfo from "../app-info/app-info.jsx";
import SearchPanel from "../search-panel/search-panel.jsx";
import AppFilter from "../app-filter/app-filter.jsx";
import EmployersList from "../employers-list/employers-list.jsx";
import EmployersAddForm from "../employer-add-form/employers-add-form.jsx";

function App () {

    const data = [
        {name: 'Alex', salary: 800, increase: true},
        {name: 'Vanya', salary:900, increase: false},
        {name: 'Anton', salary: 700, increase: true}
    ]

    return (
        <div className="app">
            <AppInfo/>

            <div className="search-panel">
                <SearchPanel/>
                <AppFilter/>
            </div>

            <EmployersList data={data}/>
            <EmployersAddForm/>
        </div>
    )
}

export default App