import { MessageCircle, ThumbsUp } from "lucide-react";

const blogs = [
  {
    title: "My Amazing Blog Title 1",
    author: "Jordan",
    likes: 142,
    comments: 44,
  },
  {
    title: "My Amazing Blog Title 2",
    author: "John",
    likes: 153,
    comments: 25,
  },
  {
    title: "My Amazing Blog Title 4",
    author: "HuXn",
    likes: 50,
    comments: 14,
  },
];



const PopularBlogs = () => {


  return (
    <div className="border w-[23rem] ml-5 mt-4 p-5 shadow-lg bg-white">
      <h3 className="p-2 font-bold text-xl">Popular Blogs</h3>

      <div>
        <ul>

          {blogs.map((blog, index) => (
            <li key={index} className="mb-4">

              <div className="flex justify-between items-center">
                <span className="font-bold mb-2">{blog.title}</span>
              </div>

              <span className="text-gray-600">Published by {blog.author}</span>

              <div className="flex items-center mt-2">
                <MessageCircle size={16}/>
                <span className="text-gray-600 ml-1 mr-4">
                  <i className="fas fa-thumbs-up"></i>{blog.likes}
                  </span>
                <ThumbsUp size={16}/>
                <span className="text-gray-600 ml-1 mr-4">
                  <i className="fas fa-thumbs-up"></i>{blog.comments}
                  </span>
              </div>
            </li>
          ))}

        </ul>
      </div>
    </div>
  )
}

export default PopularBlogs