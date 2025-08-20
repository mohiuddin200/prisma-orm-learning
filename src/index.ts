import _default = require("@prisma/client");

const prisma = new _default.PrismaClient();

const main = async () => {
  // console.log("Starting Prisma Client...");
  // const result = await prisma.post.create({
  //   data: {
  //     title: "Hello World",
  //     content: "This is a test post",
  //     author: "Mohiuddin",
  //   },
  // });

  // console.log(result);

  const getAllFromDB = await prisma.post.findMany();
  console.log(getAllFromDB);
};

main()