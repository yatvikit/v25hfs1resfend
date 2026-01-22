import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import Ct from './Ct'

const Nav = () => {
    let obj=useContext(Ct)
  return (
    <div className='nav'>
      {obj.state.token==""&&<Link to="/">Login</Link>}
        {obj.state.token==""&&<Link to="/reg">Register</Link>}
         {obj.state.token!=""&&<Link to="/search">SearchResult</Link>}
         {obj.state.role=="admin"&& <Link to="/disp">Disp</Link>}
        {obj.state.role=="admin"&& <Link to="/addres">AddResult</Link>}
         {obj.state.role=="user"&& <Link to="/ht">Hallticket</Link>}
        {obj.state.token!=""&& <Link to="/logout">Logout</Link>}
    </div>
  )
}

export default Nav