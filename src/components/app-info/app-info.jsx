import './app-info.css'

const AppInfo = (props) => {
    const { countEmpl, countEmplIncrease } = props

    return (
        <div className="app-info">
            <h1>Учет сотрудников компании</h1>
            <h2>Общее число сотрудников: {countEmpl}</h2>
            <h2>Премию получат: {countEmplIncrease}</h2>
        </div>
    )
}

export default AppInfo;