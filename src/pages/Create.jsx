import { useNavigate } from "react-router-dom";
import axios from 'axios';

export const Create = () => {
    const navigate = useNavigate();
const handleSubmit= async (event) =>{
                event.preventDefault();
                try {
                const response = await axios.post('https://itmp.sulla.hu/users', {
                name: event.target.elements.name.value, 
                email: event.target.elements.email.value,
            },
                {
                    headers: {"Content-Type": "application/json",
                },
            });
                navigate('/');
            } catch (error) {
                console.log("Hiba a hozzáadásban:", error);
            }
        };
            
    return (
        <div className="p-5 m-auto text-center content bg-ivory">
            <h2>Felhasználó hozzáadás</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">Nev</label>
                    <input type="text" className="form-control" id="name" placeholder="Nev" />
                </div>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input type="email" className="form-control" id="email" placeholder="Email" />
                </div>
                <button type="submit" className="btn btn-success">Hozzáadás</button>
            </form><br/>
            <button className="btn btn-primary bi-arrow-left" onClick={() => navigate(-1)}>Vissza</button>
        </div>
    );
}
