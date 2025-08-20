import _default = require("@prisma/client");

const prisma = new _default.PrismaClient();

const paginationSorting = async () => {
  // Offset-based pagination

  const postsOffset = await prisma.post.findMany({
    skip: 0, // Skip the first 0 posts
    take: 10, // Take the next 10 posts
    orderBy: {
      createdAt: 'desc', // Order by creation date in descending order
    },
  });

  // Cursor-based pagination
  const lastPost = postsOffset[postsOffset.length - 1]; // Get the last post from the previous query

  const postsCursor = await prisma.post.findMany({
    // cursor: {
    //   id: lastPost.id, // Use the last post's ID as the cursor
    // },
    take: 10, // Take the next 10 posts after the cursor
    skip: 1, // Skip the cursor post itself
    orderBy: {
      createdAt: 'desc', // Order by creation date in descending order
    },
  });

  console.log("Posts with Offset Pagination:", postsOffset);
};

paginationSorting()