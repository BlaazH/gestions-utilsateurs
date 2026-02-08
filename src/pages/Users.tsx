import Message from "../compement/Message";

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

function Users({users}:Props) {

    let usersSorted : User[] = users; 
const sortBy = (field:string) => {
    console.log(field);

     usersSorted = usersSorted.sort=((firstUser: User , secondUser: User) => {
        const fieldInfirstUser= firstUser[field as keyof User] || "";
        const fieldInsecondUser= secondUser[field as keyof User] || "";
        
        if(
            fieldInfirstUser > fieldInsecondUser ) {
                return 1;

            }
            
        

        if(
            fieldInfirstUser < fieldInsecondUser ) {

                return -1;

            }
            
        

        return 0;

    });

};

    return (

    
        <section >
            <div className="flex justify-end item-center text-sm my-2 gap-2">
                <span>Trier par</span>
                <button type="button" className="border bg-cyan-500 px-1 py-1 text-xs" onClick={()=> sortBy("male")}>Homme</button>
                <button type="button" className="border bg-cyan-500 px-1 py-1 text-xs" onClick={()=> sortBy("female")}>Femme</button>
            </div>
            <div className="bg-slate-200 grid grid-cols-2 gap-4 rounded-lg" >

            
{usersSorted.map(({name, gender, age, eyecolor,texte, company}: User)=> (
    <article className="border-4 border-gray-500/100 row-span-1 rounded-lg">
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