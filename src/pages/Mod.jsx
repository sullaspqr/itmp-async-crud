import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from 'react';
import axios from 'axios';

export const Mod = () => {
    const navigate = useNavigate();
    const params = useParams();
    const id = params.userId;
    const [user, setUser] = useState(
            {
                name: "",
                email: ""
            }
    );

    useEffect(() => {
        (async () => {
            try {
                const tartalom = await axios.get(`https://itmp.sulla.hu/users/${id}`);
                setUser(tartalom.data);
            } catch (error) {
                console.log("Nem sikerült a lekérés: " + error);
            }
        })();
    }, [id]);
const handleInputChange =(event) =>{
    const { name, value } = event.target;
    setUser({ ...user, [name]: value });
    console.log(user);
};
const handleSubmit= async (event) =>{
                event.preventDefault();
                try {
                const response = await axios.put(`https://itmp.sulla.hu/users/${id}`, 
                    user,
                    {
                      headers: {
                    "Content-Type": "application/json"
                    }
                })
            }
            catch (error) {
                console.log("Hiba a hozzáadásban:", error);
            }
            finally {
                navigate('/');
            }
        };
            
    return (
        <div className="p-5 m-auto text-center content bg-ivory">
            <h2>Felhasználó hozzáadás</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">Név</label>
                    <input type="text" className="form-control" id="name" 
                    name="name" defaultValue={user.name}
                    // ha az input type="number", akkor a value = {user.akarmi.toString()}
                    onChange={handleInputChange} />
                </div>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input type="email" className="form-control" id="email" 
                    name="email" defaultValue={user.email} 
                    onChange={handleInputChange}/>
                </div>
                <button type="submit" className="btn btn-success">Hozzáadás</button>
            </form><br/>
            <button className="btn btn-primary bi-arrow-left" onClick={() => navigate(-1)}>Vissza</button>
        </div>
    );
}
