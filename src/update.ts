import _default = require("@prisma/client");

const prisma = new _default.PrismaClient();

const updates = async () => {
  // Update a post by ID
  // const updatePost = await prisma.post.update({
  //   where: {
  //     id: 1, // Replace with the ID of the post you want to update
  //   },
  //   data: {
  //     title: "Updated Post Title",
  //     content: "Updated content for the post",
  //     author: "Updated Author",
  //   },
  // });

  // // Update many posts with a specific condition
  // const updateManyPosts = await prisma.post.updateMany({
  //   where: {
  //     title: "Post 1",
  //   },
  //   data: {
  //     content: "Updated content for all posts with title 'Post 1'",
  //   },
  // });

  // console.log(updateManyPosts);

  const upsertData = await prisma.post.upsert({
    where: {
      id: 10,
    },
    update: {
      title: "Upserted Post Title",
      content: "Upserted content for the post",
      author: "Upserted Author",
    },
    create: {
      title: "New Post Title",
      content: "Content for the new post",
      author: "New Author",
    },
  });

  console.log("Upserted Post:", upsertData);
};

updates();
