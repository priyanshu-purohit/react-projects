

const Post = () => {

    //GENERATE A LOT OF POSTS

    const posts = Array.from({ length: 1000 }, (_, index) => {
        return `post ${index + 1}`
    })

    return (
        <div>
            {posts.map((post) =>
                <li>{post}</li>
            )}
        </div>
    )
}

export default Post