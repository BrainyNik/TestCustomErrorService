const cds = require(
    "@sap/cds"
);
const { ErrorTypes: { AuthorizationError, BusinessLogicError }, normalizeError,Handlers } = require("@custom/error-service");

const options = { cds, tableName: "ERRORLOGS", module: "ERROR_TEST", env: "DEV" };
module.exports = cds.service.impl(
    async function () {

       

        this.on("test", Handlers.handleErrorsWrapper(async function (req) {
            // let a = bc.length;
                            // throw new Error("timepass")
            // // 
                            // throw new AuthorizationError({message:"User Not Found",module:"error",req})  
                            // throw new BusinessLogicError({message:"Business Failed",module:"test",req,target:"Target Name",status:400});
              
                             let tx = cds.tx(req);

                            let res = await tx.run(`select * from ERRORLOG`);
                            console.log(JSON.stringify(res));
                            await tx.commit();

        }, options));
        //         this.on("test", async (req) => {
        //             try {
        //                   let a = bc.length;
        //                 // throw new Error("timepass")
        // // 
        //                 // throw new AuthorizationError({message:"User Not Found",module:"error",req})  
        //             } catch (err) {

        //             }


        //         });

        // this.on("error", async (err, req) => {
        //     console.log("error incoming");
        //     if (err instanceof CustomError) {
        //         await err.logError({ cds, tableName: "ERRORLOGS" });
        //         // return cds.error(err.toCdsError());
        //         return cds.error(err.toCdsError())

        //     }

        // })
    }

)  