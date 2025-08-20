import _default = require("@prisma/client");

const prisma = new _default.PrismaClient();

const main = async () => {
  // Create single post
  // const result = await prisma.post.create({
  //   data: {
  //     title: "Hello World",
  //     content: "This is a test post",
  //     author: "Mohiuddin",
  //   },
  // });

  // Create multiple posts

  const createMany = await prisma.post.createMany({
    data: [
      {
        title: "Post 1",
        content: "Content for post 1",
        author: "Author 1",
      },
      {
        title: "Post 2",
        content: "Content for post 2",
        author: "Author 2",
      },
    ],
  });

  const getAllFromDB = await prisma.post.findMany();
  console.log(createMany);
};

main();
