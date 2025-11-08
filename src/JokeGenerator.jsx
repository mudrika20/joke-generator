import { useState } from "react"
const JokeGenerator = () => {
    const [joke,setJoke] = useState("")
    const [welcome,setWelcome] = useState("Welcome to your Joke generator App")
    const jokeDisplay = async () =>{
        await fetch("https://official-joke-api.appspot.com/random_joke")
        .then((response)=> response.json())
        .then((joke)=> setJoke(joke))
        .catch(()=>alert("Problem displaying a Joke.."))
        setWelcome("");
    }
    return(
        <>
            <h1>{welcome}</h1>
            <h1>{joke.setup}</h1>
            <h1>{joke.punchline}</h1>

            <button onClick={jokeDisplay}>HUMOUR ME</button>
            
        </>
    )
}
export default JokeGenerator
