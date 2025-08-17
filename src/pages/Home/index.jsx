import './style.css'
import { FaRegTrashAlt } from "react-icons/fa";

function Home() {
  const users = [{
    id: '1234124214',
    name: 'Joao',
    age: 25,
    email: 'joaomakenze@gmail.com',
  },
  {    
    id: '9999999',
    name: 'Joao vitor',
    age: 17,
    email: 'joao@gmail.com',
  }
]

  return (
    <div className="container">
      <form >
        <h1>Cadastro de Usuário</h1>
        <input placeholder='Nome' name='nome' type="text" />
        <input placeholder='Idade' name='idade' type="number" />
        <input placeholder='E-mail' name='email' type="email" />
        <button type='button'>Cadastrar</button>
      </form>

    { users.map( user => (
      <div key={user.id} className='card'>
        <div>
          <p>nome: <span>{user.name}</span></p>
          <p>Idade: <span>{user.age}</span></p>
          <p>email: <span>{user.email}</span></p>
        </div>
        <button>
          <FaRegTrashAlt className='icon-trash' />
        </button>
      </div>

    ) )}

    </div>
      
  )
}

export default Home
