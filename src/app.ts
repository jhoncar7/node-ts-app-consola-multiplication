import { yarg } from "./config/plugins/args.plugin";
import { ServerApp } from "./presentation/server-app";



const main = async () => {

    let { b: base, l: limit, s: showTable, n: fileName, d: fileDestination } = yarg;

    console.log({ fileName })

    if (!fileName) fileName = `table-${base}`

    ServerApp.run({ base, limit, showTable, fileName, fileDestination });
}

(async () => {

    await main();

})();
