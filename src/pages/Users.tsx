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
function Users(props:Props) {
// destructurer les props 
    
    // const users=props.users;
    const {users} = props;


    return (

    
        <section className="bg-slate-200 grid grid-cols-2 gap-4 rounded-lg" >
{users.map(({name, gender, age, eyecolor,texte, company}: User)=> (
    <article className="border-4 border-gray-500/100 row-span-1 rounded-lg">
<h2 className="text-lg font-serif">{name} </h2> 
<h3>{gender} {age} {eyecolor} </h3>  
<h3>
     {texte}</h3>
     <h3>{company}</h3>
    </article>
    ))}
        </section>
    );
};

export default Users;