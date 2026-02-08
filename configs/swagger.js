const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const configSwagger = (app) => {
  const swaggerDocument = swaggerJsDoc({
    swaggerDefinition: {
      openapi: "3.0.1",
      info: {
        title: "Social project apis - Test By Mohammad Naghavi  ❤️ ",
        description:
          "Social Media project apis with nodejs + express.js + MongoDB",
        version: "1.0.0",
      },
    },
    apis: [],
  });

  const swagger = swaggerUi.setup(swaggerDocument, {});
  app.use("/api-docs", swaggerUi.serve, swagger);
};

module.exports = configSwagger;
