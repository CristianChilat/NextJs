import { getPosts } from "@/shared/lib/posts";
import { Post } from "@/shared/components/Post";

async function Page () {
    const posts = getPosts()

    return (
        <ul>
            {posts.map((post) => (
                <Post key={post.id} post={post}/>
            ))}
        </ul>
    )
}

export default Page;