

type Message = {
    id: string;
    texte:string;
};
type Props = {
    messages:Message[];
};
function Messages(props: Props) {
const messages= props.messages;

    return (<section>
{messages.map((message:Message)=> (<article>
        <h1>{message.texte}</h1>
        <h2>{message.id}</h2>
    </article>))}
    </section>);

    
}; 
export default Messages;