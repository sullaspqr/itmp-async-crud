import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export const Del = () =>{
    const [user, setUser] = useState([]);
    const [isPending, setPending] = useState(false);
    const params = useParams();
    const id = params.userId;
    const navigate = useNavigate();

    useEffect(() => {
        setPending(true);
        (async () =>{
            try {
                const tartalom = await axios.get(`https://itmp.sulla.hu/users/${id}`);
                setUser(tartalom.data);

            }
            catch(error) { console.log(" Nem sikerült a lekérés: " + error); 
            }
            finally { setPending(false);} 
            })();
        },[id]);
    return (
        <div className="p-5 m-auto text-center content bg-ivory">
            { isPending || !user.id ? (
                <div className="spinner-border"></div>
            ) : (
                <div>
                    <h2>Törlendő felhasználó adatai:</h2>
<form onSubmit={(event) => {
    event.preventDefault();
    (async () => {
        try {
            await axios.delete(`https://itmp.sulla.hu/users/${id}`);
            navigate('/');
        } catch (error) {
            console.log("Nem sikerült a törlés: ", error);
        }
    })();
}}>
                    <div className="card" style={{width: "20rem"}} key={user.id}>
    <ul className="list-group list-group-flush">
    <li className="list-group-item">ID: {user.id}</li>
    <li className="list-group-item">Felhasználónév: {user.name}</li>
    <li className="list-group-item">E-mail cím: {user.email}</li>
    <li className="btn btn-primary bi bi-arrow-left"><Link to={"/"} style={{color: "white"}}>Vissza</Link></li>
  </ul>
<input type="submit" value="Törlés" className="btn btn-danger"/>                
</div>
</form>
                </div>
            )}
        </div>
    );
}
