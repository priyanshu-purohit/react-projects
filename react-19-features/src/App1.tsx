import { useState, useTransition } from "react"
import Home from "./components/Home";
import Contact from "./components/Contact";
import Post from "./components/Post";




const App1 = () => {

    
    const [activeTab, setActiveTab] = useState("home");
    const [isPending, startTransition] = useTransition();
    


    const handleTabChange = (tab: string) => {
        startTransition(() => {
            setActiveTab(tab);
        });
        
        
    };


    const renderContent = () => {
        switch(activeTab){
            case 'home':
                return <Home/>
                
            case 'contact':
                return <Contact/>;
                
            case 'post':
                return <Post/>
                
            default:
                return <Home/>
        }

        console.log('hello');
    }

    
    
    return (
        <div>
            <div className="tabs">

                
                <button
                    className="borer-2 border-solid border-black-500 p-4 m-2"
                    onClick={() => handleTabChange('home')}
                >
                    Home
                </button>

                <button
                    className="borer-2 p-4 m-2"
                    onClick={() => handleTabChange('contact')}
                >
                    Contact
                </button>
                <button
                    className="borer-2 p-4 m-2"
                    onClick={() => handleTabChange('post')}
                    >
                    Post
                </button>
            </div>

            {isPending && <p>Loading...</p>}

            <div className="content">{ renderContent() }</div>
        </div>
    )
}

export default App1