import { useState } from "react";
<<<<<<< HEAD:src/pages/Users.tsx
import Message from "../compement/Message";
=======
import Message from "../../compement/Message";
import { USERS } from '../../utils/data';

>>>>>>> b8b7b5f (nv):src/pages/users/Users.tsx

type User ={
    id: string;
    age:number;
    eyecolor:string;
    name:string;
    gender: string;
    company:string;
    texte:string;
};
type Props= {

    users:User[];
};
// destructurer les props 
    
    // **const users=props.users;
    //const {users} = props;

function Users() {
    
    const [usersSorted, setUsersSorted] = useState<User[]>(USERS);
const sortBy = (field:string, value: string) => {

     const result = usersSorted.sort((firstUser: User , secondUser: User) => {
        const fieldInfirstUser= firstUser[field as keyof User] || "";
        const fieldInsecondUser= secondUser[field as keyof User] || "";
        let order = 1;
        if (value === "male") {
            order = -1;
        }
        let sortResult = 0;
        if(
            fieldInfirstUser > fieldInsecondUser ) {
                sortResult = 1;

            }
            
        

        if(
            fieldInfirstUser < fieldInsecondUser ) {

               sortResult = -1;

            }
            
        

        return sortResult*order;

    });

    setUsersSorted([...result]);
};  

    return (

    
        <section >
            <div className="flex justify-end item-center text-sm my-2 gap-2">
                <span>Trier par</span>
                <button type="button" className="border bg-cyan-500 px-1 py-1 text-xs" onClick={()=> sortBy("gender", "male")}>Homme</button>
                <button type="button" className="border bg-cyan-500 px-1 py-1 text-xs" onClick={()=> sortBy("gender", "female")}>Femme</button>
                <button type="button" className="border bg-cyan-500 px-1 py-1 text-xs" onClick={()=> sortBy("gender", "female")}>DE A-Z/Z-A</button>
            </div>
            <div className="bg-slate-200 grid grid-cols-2 gap-4 rounded-lg" >

            
{usersSorted.map(({id, name, gender, age, eyecolor,texte, company}: User)=> (
    <article className="border-4 border-gray-500/100 row-span-1 rounded-lg" key={id}>
<h2 className="text-lg font-serif">{name} </h2> 
<h3>{gender} {age} {eyecolor} </h3>  
<h3>
     {texte}</h3>
     <h3>{company}</h3>
    </article>
    ))}
    </div>
        </section>
    );
};

export default Users;