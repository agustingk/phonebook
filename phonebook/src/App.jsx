  import { useState } from 'react'
  import Person from './components/Person'
  import PersonForm from './components/PersonForm'
  import Filter from './components/Filter'
  import Numbers from './components/Numbers'

  const App = () => {

    const [persons, setPersons] = useState([
      { name: 'Arto Hellas', number: '040-123456', id: 1 },
      { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
      { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
      { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
    ])

    const [newName, setNewName] = useState('')
    const [newNumber, setNewNumber] = useState('')
    const [searchName, setSearchName] = useState('')

    const handleNameChange = (event) => {
      setNewName(event.target.value)
    }

    const handleNumberChange = (event) => {
      setNewNumber(event.target.value)
    }

    const handleSearchChange = (event) =>{
      setSearchName(event.target.value)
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

    const numbersToShow = persons.filter(person =>
      person.name.toLowerCase().includes(searchName.toLowerCase())
    )

    return (
      <div>

        <h2>Phonebook</h2>

        <Filter searchName={searchName} handleSearchChange={handleSearchChange}/>
        

        <h2>Add a new</h2>

        <PersonForm newName={newName} newNumber={newNumber} addPerson={addPerson} handleNameChange={handleNameChange} handleNumberChange={handleNumberChange}/>

        <h2>Numbers</h2>

        <Numbers numbersToShow={numbersToShow} persons={persons}/>

      </div>
    )
  }

  export default App