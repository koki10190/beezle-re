import { io } from "socket.io-client";
import { dm_uri } from "../links";

const dmSocket = io("https://server.beezle.lol:9000", { transports: ["polling"] });
export default dmSocket;
