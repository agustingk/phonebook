  import { useState } from 'react'
  import Person from './components/Person'

  const App = () => {
    const [persons, setPersons] = useState([
      { name: 'Arto Hellas' }
    ]) 
    const [newName, setNewName] = useState('')

    const handleNameChange = (event) => {
      setNewName(event.target.value)
    }

    const addName = (event) => {
      event.preventDefault()

      if(persons.some(person => person.name === newName)){
        alert(`${newName} used!`)
      }
      else{
        const personObject = {
        name: newName,
      }

      setPersons(persons.concat(personObject))
      setNewName('')
      }
    }



    return (
      <div>
        <h2>Phonebook</h2>
        <form onSubmit={addName}>
          <div>
            name: <input value={newName} onChange={handleNameChange}/>
          </div>
          <div>
            <button type="submit">add</button>
          </div>
        </form>

        <div>debug: {newName}</div>

        <h2>Numbers</h2>
        <ul>
          {persons.map((person) => (
            <Person key={person.name} person={person}/>
          ))}
        </ul>
      </div>
    )
  }

  export default App