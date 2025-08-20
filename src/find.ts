import _default = require("@prisma/client");

const prisma = new _default.PrismaClient();

const main = async () => {
    // Find first post
  // const findFirst = await prisma.post.findFirst({
  //   where: {
  //     published: true, 
  //   }
  // })

  // // Find first post
  // const findFirstOrThrow = await prisma.post.findFirstOrThrow({
  //   where: {
  //     published: true, 
  //   }
  // })

  // Find unique post by ID
  const findUnique = await prisma.post.findUnique({
    where: {
      id: 1,
    }
  })

  console.log(findUnique);
};

main()