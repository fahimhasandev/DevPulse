import dotenv from "dotenv";
import path from "node:path";

dotenv.config({
  path: path.join(process.cwd(), ".env"),
});

const config = {
  port: process.env.PORT || 3000,
  connnection_string: process.env.NEODB_CONNECTION as string,
  jwt_secret: process.env.JWT_SECRET as string,
  refresh_secret: process.env.REFRESH_SECRET as string,
};

export default config;
