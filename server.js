const express = require("express");
const configSwagger = require("./configs/swagger");

const app = express();
configSwagger(app);
app.use(express.json());

app.post("/courses", (req, res) => {
  return res.json({
    message: "Course created successfully :))",
    data: {
      name: req.body.name,
      page: {
        title: req.body.page.title,
        description: req.body.page.description,
      },
    },
  });
});

app.listen(3000, () => {
  console.log(`Server running on port 3000`);
});
