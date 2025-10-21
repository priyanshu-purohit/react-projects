import { useEffect, useState } from "react"


interface Authors {
    name: string;
    isFollowing: boolean;
    image: string;
}

const TopSeller = () => {

    const [authors, setAuthors] = useState<Authors[]>([]);



    useEffect(() => {
        const fetchAuthors = async () => {
            try {
                const response = await fetch("https://randomuser.me/api/?results=5");
                const data = await response.json();
                // console.log(data);

                const authorData: Authors[] = data.results.map((user: any) => ({
                    name: `${user.name.first} ${user.name.last}`,
                    isFollowing: false,
                    image: user.picture.medium,
                }))

                setAuthors(authorData);

            }
            catch (error) {
                console.log("Error fetching authors:", error);
            }
        };

        fetchAuthors();
    }, []);



    const handleFollow = (index: number) => {
        setAuthors((prevAuthor) =>
        prevAuthor.map((author, i) => i === index ? { ...author, isFollowing: !author.isFollowing }: author )
        );
    }

    return (
        <div className="border rounded shadow-lg p-5 mt-[5rem] mx-5 w-[23rem]">
            <h2 className="font-bold text-xl p-2">Top Sellers</h2>

            <ul>
                {authors.map((authors, index ) => (
                    <li key={index}  className="flex items-center justify-between mb-4">
                        <section className="flex items-center justify-between mb-4">
                            <img
                            className="w-[25%] h-[25%] justify-center rounded-full"
                            src={authors.image}
                            alt={authors.name}
                            />
                            <span className="ml-4">{authors.name}</span>
                        </section>
                        <button
                        className={`ml-5 border rounded px-5 ${authors.isFollowing ? 'bg-red-500' : 'bg-black'} text-white`}
                        onClick={() => handleFollow(index)}
                        >
                            {authors.isFollowing ? 'Unfollow' : 'Follow'}
                        </button>
                    </li>
                ))}
            </ul>

        </div>
    )
}

export default TopSeller