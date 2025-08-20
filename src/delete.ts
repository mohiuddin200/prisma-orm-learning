import _default = require("@prisma/client");

const prisma = new _default.PrismaClient();

const deleteData = async () => {

  const deletePost = await prisma.post.deleteMany({
    where: {
      published: false, // Replace with your condition
    },
  })
   
  console.log("Deleted Post:", deletePost);
};

deleteData()