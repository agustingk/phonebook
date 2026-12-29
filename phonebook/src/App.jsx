  import { useState } from 'react'
  import Person from './components/Person'

  const App = () => {

    const [persons, setPersons] = useState([
      {
        name: 'Arto Hellas',
        number: '123'
      }
    ]) 

    const [newName, setNewName] = useState('')
    const [newNumber, setNewNumber] = useState('')

    const handleNameChange = (event) => {
      setNewName(event.target.value)
    }

    const handleNumberChange = (event) => {
      setNewNumber(event.target.value)
    }

    const addPerson = (event) => {
      event.preventDefault()

      if(persons.some(person => person.name === newName)){
        alert(`${newName} used!`)
      }
      else{
        const personObject = {
        name: newName,
        number: newNumber
      }

      setPersons(persons.concat(personObject))
      setNewName('')
      setNewNumber('')
      }
    }


    return (
      <div>
        <h2>Phonebook</h2>

        <form onSubmit={addPerson}>
          <div>
            name: <input value={newName} onChange={handleNameChange}/>
            number: <input value={newNumber} onChange={handleNumberChange}/>
          </div>
          <div>
            <button type="submit">add</button>
          </div>
        </form>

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