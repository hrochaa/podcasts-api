import * as http from "http";

import { getFilterEpisodes, getListEpisodes } from './controllers/podcasts-controller';

import { Routes } from './routes/routes';
import { HttpMethod } from "./utils/http-method";

const server = http.createServer( async (req: http.IncomingMessage, res: http.ServerResponse) => {

    const [baseUrl, queryString] = req.url?.split("?") ?? ["", ""];

	if (req.method === HttpMethod.GET && baseUrl === Routes.LIST) {
        await getListEpisodes(req, res);
        }
    
    if (req.method === HttpMethod.GET && baseUrl === Routes.EPISODE) {
        await getFilterEpisodes(req, res);
        }
    }   
);

server.listen(process.env.PORT, () => {
    console.log("Server is running on http://localhost:" + process.env.PORT);
});