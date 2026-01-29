import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export const List = () =>{
    const [users, setUsers] = useState([]);
    const [isPending, setPending] = useState(false);

    useEffect(() => {
        setPending(true);
        (async () =>{
            try {
                const tartalom = await axios.get("https://itmp.sulla.hu/users");
                setUsers(tartalom.data);
                console.log(tartalom.data);
                console.log(isPending);
            }
            catch(error) { console.log(" Nem sikerült a lekérés: " + error); 
                console.log(isPending);
            }
            finally { setPending(false);} 
            })();
        },[]);
    return (
        <div className="p-5 m-auto text-center content bg-ivory">
            { isPending ? (
                <div className="spinner-border"></div>
            ) : (
                <div>
                    <h2>Felhasználók listája</h2>
                    {users.map(user =>(
                    <div className="card" style={{width: "20rem"}} key={user.id}>
                    
    <ul className="list-group list-group-flush">
    <li className="list-group-item">ID: {user.id}</li>
    <li className="list-group-item">Felhasználónév: {user.name}</li>
    <li className="list-group-item">E-mail cím: {user.email}</li>
    <li className="btn btn-primary bi bi-eye"><Link to={"/user-single/" + user.id} style={{color: "white"}}>Részletek</Link></li>
    <li className="btn btn-warning bi bi-pencil-square"><Link to={"/user-mod/" + user.id} style={{color: "white"}}>Módosítás</Link></li>
    <li className="btn btn-danger bi bi-trash3"><Link to={"/user-del/" + user.id} style={{color: "white"}}>Törlés</Link></li>
  </ul>
</div>
                        
                    ))}
                </div>
            )}
        </div>
    );
}
