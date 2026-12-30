import Person from "./Person"

const Numbers = ({ numbersToShow,  }) => {
    return(
        <>
            <ul>
                {numbersToShow.map(person => (
                    <Person key={person.name} person={person}/>
                ))}
            </ul>
        </>
    )
}

export default Numbers